import { useEffect, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { LAND } from '../data/land'

type V3 = [number, number, number]
const RAD = Math.PI / 180
const DUBAI: [number, number] = [25.2, 55.3]
// وجهات خطوط الاتصال المنطلقة من دبي [خط العرض، خط الطول]
const CITIES: [number, number][] = [[51.5, -0.1], [30, 31.2], [24.7, 46.7], [1.35, 103.8], [28.6, 77.2], [41, 29], [35.7, 139.7], [-1.3, 36.8], [40.7, -74], [-33.9, 151.2], [52.5, 13.4], [39.9, 116.4]]

const vec = (lat: number, lng: number): V3 => [Math.cos(lat * RAD) * Math.sin(lng * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lng * RAD)]

// نقاط اليابسة موزعة بكثافة متساوية على سطح الكرة + قربها من دبي (للتلوين)
let cache: { p: V3; near: number }[] | null = null
function landPoints() {
  if (cache) return cache
  const raw = atob(LAND), home = vec(...DUBAI)
  const land = (lat: number, lng: number) => {
    const k = Math.min(89, Math.floor((90 - lat) / 2)) * 180 + (Math.floor((lng + 180) / 2) % 180)
    return (raw.charCodeAt(k >> 3) >> (7 - (k & 7))) & 1
  }
  cache = []
  for (let lat = -58; lat <= 82; lat += 2) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / 2))
    for (let j = 0; j < n; j++) {
      const lng = -180 + (360 * j) / n
      if (!land(lat, lng)) continue
      const p = vec(lat, lng)
      cache.push({ p, near: Math.max(0, p[0] * home[0] + p[1] * home[1] + p[2] * home[2]) ** 5 })
    }
  }
  return cache
}

// مسار مقوّس بين نقطتين يرتفع عن السطح
function arc(a: V3, b: V3): V3[] {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), out: V3[] = []
  for (let s = 0; s <= 40; s++) {
    const t = s / 40, k1 = Math.sin((1 - t) * w) / Math.sin(w), k2 = Math.sin(t * w) / Math.sin(w), h = 1 + Math.sin(Math.PI * t) * Math.min(0.32, w * 0.2)
    out.push([(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h])
  }
  return out
}
const ARCS = CITIES.map((c) => arc(vec(...DUBAI), vec(...c)))

// تدرج من الأزرق البارد إلى الذهبي كلما اقتربت النقطة من دبي، مع 8 مستويات عمق
const SHADES = Array.from({ length: 6 }, (_, g) => Array.from({ length: 8 }, (_, d) => {
  const t = g / 5, mix = (a: number, b: number) => Math.round(a + (b - a) * t)
  return `rgba(${mix(112, 255)},${mix(150, 205)},${mix(235, 110)},${(0.12 + (d / 7) * 0.88).toFixed(2)})`
}))

/** كرة أرضية نقطية متمركزة على دبي. turn: زاوية إضافية بالدرجات (من السحب مثلاً) */
export default function Globe({ className = '', turn }: { className?: string; turn?: MutableRefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current, g = cv?.getContext('2d')
    if (!cv || !g) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pts = landPoints(), tilt = -8 * RAD, ct = Math.cos(tilt), st = Math.sin(tilt)
    let raf = 0, visible = false, S = 0

    const draw = (ms: number) => {
      if (S < 10) return
      const T = ms / 1000, R = S * 0.4, C = S / 2, dot = Math.max(1, R / 125)
      const l0 = (50 + (still ? 0 : Math.sin(T * 0.12) * 32) + (turn?.current ?? 0)) * RAD, cl = Math.cos(l0), sl = Math.sin(l0)
      const proj = ([x, y, z]: V3): V3 => { const a = x * cl - z * sl, b = x * sl + z * cl; return [a, y * ct - b * st, y * st + b * ct] }
      g.clearRect(0, 0, S, S)
      // جسم الكرة وحافتها المضيئة
      const body = g.createRadialGradient(C - R * 0.25, C - R * 0.5, R * 0.1, C, C, R)
      body.addColorStop(0, '#1C3474'); body.addColorStop(0.65, '#0B1640'); body.addColorStop(1, '#060C24')
      g.fillStyle = body; g.beginPath(); g.arc(C, C, R, 0, 7); g.fill()
      const rim = g.createLinearGradient(0, C - R, 0, C + R)
      rim.addColorStop(0, 'rgba(160,195,255,.95)'); rim.addColorStop(0.55, 'rgba(110,150,240,.12)'); rim.addColorStop(1, 'rgba(110,150,240,0)')
      g.strokeStyle = rim; g.lineWidth = Math.max(1, R / 160); g.stroke()

      // تُجمع النقاط حسب درجتها اللونية: تعبئة واحدة لكل درجة بدل تعبئة لكل نقطة
      const batch = SHADES.map((row) => row.map(() => new Path2D()))
      for (const { p, near } of pts) {
        const [x, y, z] = proj(p)
        if (z < 0.03) continue
        const s = dot * (0.7 + z * 0.75), X = C + x * R, Y = C - y * R, path = batch[Math.min(5, Math.round(near * 5))][Math.min(7, Math.round(z * 7))]
        path.moveTo(X + s, Y); path.arc(X, Y, s, 0, 7)
      }
      batch.forEach((row, i) => row.forEach((path, j) => { g.fillStyle = SHADES[i][j]; g.fill(path) }))

      g.lineCap = 'round'
      ARCS.forEach((path, k) => {
        const head = still ? 1 : ((T * 0.22 + k * 0.37) % 1.6)
        const q = path.map(proj)
        for (let s = 0; s < 40; s++) {
          const [x, y, z] = q[s], [x2, y2] = q[s + 1]
          if (z < 0 && x * x + y * y < 1) continue
          const lag = head - s / 40, glow = lag >= 0 && lag < 0.35 ? 1 - lag / 0.35 : 0
          g.strokeStyle = `rgba(255,214,130,${(0.16 + glow * 0.84).toFixed(2)})`; g.lineWidth = dot * (0.7 + glow * 1.1)
          g.beginPath(); g.moveTo(C + x * R, C - y * R); g.lineTo(C + x2 * R, C - y2 * R); g.stroke()
        }
      })

      const [dx, dy, dz] = proj(vec(...DUBAI))
      if (dz > 0) {
        const X = C + dx * R, Y = C - dy * R, w = still ? 0.4 : (T * 0.6) % 1
        g.fillStyle = '#FFF3D0'; g.beginPath(); g.arc(X, Y, dot * 2.6, 0, 7); g.fill()
        g.strokeStyle = `rgba(255,226,160,${1 - w})`; g.lineWidth = dot; g.beginPath(); g.arc(X, Y, dot * (3 + w * 12), 0, 7); g.stroke()
      }
    }
    const loop = (ms: number) => { draw(ms); raf = visible && !still ? requestAnimationFrame(loop) : 0 }
    const size = () => {
      const r = cv.clientWidth, d = Math.min(2, window.devicePixelRatio || 1)
      S = Math.round(r * d); cv.width = cv.height = S; draw(performance.now())
    }
    const ro = new ResizeObserver(size); ro.observe(cv)
    // لا رسم خارج الشاشة
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop) })
    io.observe(cv)
    return () => { cancelAnimationFrame(raf); visible = false; ro.disconnect(); io.disconnect() }
  }, [turn])
  return <canvas ref={ref} aria-hidden="true" className={`aspect-square ${className}`} />
}
