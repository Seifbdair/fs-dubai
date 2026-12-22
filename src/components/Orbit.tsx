import { useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import Globe from './Globe'

const shots = [
  { src: '/assets/1.jpeg', alt: 'قاعة اجتماعات المعهد' },
  { src: '/assets/Picture12.png', alt: 'فريق المعهد في اجتماع عمل' },
  { src: '/assets/4.png', alt: 'غرفة عمليات ومتابعة دولية' },
  { src: '/assets/2.jpeg', alt: 'اجتماع حول الإستراتيجيات الإقليمية' },
  { src: '/assets/Picture10.png', alt: 'اجتماع استراتيجي حول الخرائط' },
  { src: '/assets/3.jpeg', alt: 'نفكر إقليمياً ونستشرف عالمياً' },
  { src: '/assets/Picture22.png', alt: 'لقاء مهني في بيئة عمل حديثة' },
]

/** صور المعهد تدور في مدار حول الكرة الأرضية، ويمكن سحبها يميناً ويساراً */
export default function Orbit() {
  const box = useRef<HTMLDivElement>(null)
  const turn = useRef(0) // دوران إضافي للكرة (درجات)
  const st = useRef({ a: 0.35, v: 0, drag: false, x: 0 })

  useEffect(() => {
    const el = box.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-shot]'))
    let raf = 0, last = 0, visible = false
    const place = () => {
      const W = el.clientWidth, H = el.clientHeight, w = items[0].offsetWidth
      const rx = Math.min(W / 2 - w * 0.46 - 8, Math.max(w * 1.32, H * 1.12)), ry = H * 0.13
      items.forEach((it, k) => {
        const t = st.current.a + (k / items.length) * Math.PI * 2, x = Math.sin(t), z = Math.cos(t), s = 0.62 + (z + 1) * 0.21
        it.style.transform = `translate(-50%,-50%) translate(${x * rx}px,${z * ry}px) perspective(900px) rotateY(${-x * 34}deg) scale(${s})`
        it.style.zIndex = String(z > 0 ? 60 + Math.round(z * 30) : 10 + Math.round((z + 1) * 10)) // الكرة عند 50
        it.style.filter = `brightness(${(0.45 + (z + 1) * 0.29).toFixed(2)})`
      })
    }
    const loop = (ms: number) => {
      const dt = Math.min(50, ms - last) / 1000; last = ms
      const s = st.current
      if (!s.drag) { s.a += (0.13 + s.v) * dt; s.v *= Math.exp(-dt * 2.2); turn.current *= Math.exp(-dt * 0.5) }
      place()
      raf = visible && !still ? requestAnimationFrame(loop) : 0
    }
    const ro = new ResizeObserver(place); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(loop) } })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); visible = false; ro.disconnect(); io.disconnect() }
  }, [])

  const down = (e: PointerEvent) => { st.current.drag = true; st.current.x = e.clientX; st.current.v = 0; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e: PointerEvent) => {
    const s = st.current
    if (!s.drag) return
    const dx = e.clientX - s.x; s.x = e.clientX
    s.a += dx * 0.005; s.v = Math.max(-3, Math.min(3, dx * 0.12)); turn.current -= dx * 0.25
  }
  const up = () => { st.current.drag = false }

  return (
    <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      className="relative h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing">
      <div className="halo absolute left-1/2 top-1/2 z-0 aspect-square h-[135%] -translate-x-1/2 -translate-y-1/2" />
      <Globe turn={turn} className="pointer-events-none absolute left-1/2 top-[50%] z-50 h-[108%] md:h-[122%] -translate-x-1/2 -translate-y-1/2" />
      {shots.map((s) => (
        <figure key={s.src} data-shot className="absolute left-1/2 top-[61%] w-[clamp(132px,21vw,310px)] will-change-transform">
          <img src={s.src} alt={s.alt} draggable={false} className="aspect-[1376/768] w-full rounded-[1.4rem] object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/25" />
        </figure>
      ))}
    </div>
  )
}
