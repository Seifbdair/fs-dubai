import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { tracks, trainingCards } from '../data/instituteData'
import { TrackIcon } from './icons'
import { wrap } from './ui'

const itemsOf = (id: string) => tracks.find((t) => t.id === id)?.items ?? []
const light = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
}

/**
 * شريط «مجالات التدريب» الأفقي (RTL).
 * heading: إظهار عنوان القسم — focus: معرّف فئة يُنتقل إليها وتُفتح قائمتها — inquire: الرابط السفلي يفتح نموذج الاستفسار بدل صفحة المؤهلات
 */
export default function TrainingCarousel({ heading = true, focus, inquire = false }: { heading?: boolean; focus?: string | null; inquire?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [lead, setLead] = useState(0) // أول بطاقة ظاهرة من اليمين
  const [end, setEnd] = useState(false)
  const n = trainingCards.length
  const i = end ? n - 1 : lead

  const cards = () => Array.from(ref.current?.children ?? []) as HTMLElement[]
  const edge = () => { const el = ref.current!; return el.getBoundingClientRect().right - parseFloat(getComputedStyle(el).paddingRight) }
  const sync = () => {
    const el = ref.current
    if (!el) return
    setEnd(Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4)
    const right = edge()
    let best = 0, dist = Infinity
    cards().forEach((c, k) => { const d = Math.abs(c.getBoundingClientRect().right - right); if (d < dist) { dist = d; best = k } })
    setLead(best)
  }
  const goTo = (k: number) => {
    const c = cards()[Math.max(0, Math.min(n - 1, k))]
    if (c) ref.current?.scrollBy({ left: c.getBoundingClientRect().right - edge(), behavior: 'smooth' })
  }
  useEffect(() => { window.addEventListener('resize', sync); return () => window.removeEventListener('resize', sync) }, [])
  // فتح فئة محددة (من القائمة المنسدلة مثلاً)
  useEffect(() => {
    const k = trainingCards.findIndex((c) => c.track === focus)
    if (k < 0) return
    const d = cards()[k]?.querySelector('details')
    if (d) d.open = true
    goTo(k)
  }, [focus])

  const arrow = 'grid h-14 w-14 place-items-center rounded-full bg-navy text-goldHi transition hover:bg-gold hover:text-ink disabled:bg-transparent disabled:text-body/40 disabled:ring-1 disabled:ring-line'

  return (
    <section id="training" className="ice-band overflow-hidden py-16 md:py-24">
      <div className={`${wrap} mb-10 flex flex-wrap items-end justify-between gap-8`}>
        {heading ? (
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl">مجالات التدريب</h2>
            <p className="mt-5 text-[1.1rem]">منظومة متكاملة من البرامج التدريبية المهنية والخدمات التعليمية المتخصصة، لتمكين الأفراد والمؤسسات من بناء الكفاءات، وتعزيز التميز المهني والقيادي، وتطوير القدرات الاستراتيجية لمواكبة التحولات العالمية وصناعة مستقبل أكثر تأثيرًا.</p>
          </div>
        ) : <span className="text-lg font-bold text-ink">مجال تدريبي {i + 1} من {n}</span>}
        {/* RTL: السهم الأيمن للسابق، والأيسر للتالي */}
        <div className="flex gap-2">
          <button type="button" aria-label="المجال السابق" onClick={() => goTo(lead - 1)} disabled={lead === 0} className={arrow}><ChevronRight /></button>
          <button type="button" aria-label="المجال التالي" onClick={() => goTo(lead + 1)} disabled={end} className={arrow}><ChevronLeft /></button>
        </div>
      </div>

      <div ref={ref} onScroll={sync} tabIndex={0} aria-label="مجالات التدريب" className="track flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overflow-y-hidden pb-8 pt-3">
        {trainingCards.map((c, k) => (
          <article key={c.track} id={`course-${c.track}`} onPointerMove={light}
            className="beam group flex min-h-[470px] w-[min(84vw,385px)] shrink-0 snap-start flex-col rounded-[2.2rem] p-8 text-[#C6D1EE] shadow-[0_30px_60px_-30px_rgba(10,18,48,.8)] transition-transform duration-500 hover:-translate-y-2">
            <TrackIcon id={c.track} className="pointer-events-none absolute -bottom-10 -left-10 -z-10 h-60 w-60 text-white/[.055] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
            <div className="mb-10 flex items-start justify-between">
              <TrackIcon id={c.track} className="h-14 w-14 text-gold" />
              <span className="text-lg font-bold leading-none text-mist">{String(k + 1).padStart(2, '0')}</span>
            </div>
            <span className="text-[15px] text-gold">{c.tag}</span>
            <h3 className="mb-3 mt-1 text-[1.65rem] !text-white">{c.title}</h3>
            <p className="text-[1.02rem] leading-[1.85]">{c.desc}</p>
            <div className="mt-auto pt-6">
              {c.more && <>
                <details className="[&[open]_summary_span]:rotate-45">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 border-t border-white/15 pt-4 font-bold text-goldHi [&::-webkit-details-marker]:hidden">
                    {c.more}<span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-300"><Plus size={18} /></span>
                  </summary>
                  <ul className="mt-3 space-y-2 text-[.98rem] leading-[1.6]">
                    {itemsOf(c.track).map((x) => <li key={x} className="relative ps-4 before:absolute before:start-0 before:top-[.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold before:content-['']">{x}</li>)}
                  </ul>
                </details>
                <Link to={inquire ? `/contact?program=${encodeURIComponent(tracks.find((t) => t.id === c.track)?.title ?? c.title)}` : `/qualifications?track=${c.track}`} className="mt-4 inline-flex items-center gap-1.5 font-bold text-white transition-colors hover:text-gold">{inquire ? 'استفسر عن هذا البرنامج' : 'استكشف البرنامج الكامل'}<ArrowUpLeft size={18} /></Link>
              </>}
              <p className="mt-4 text-[14px] text-mist">{c.footer}</p>
            </div>
          </article>
        ))}
      </div>

      <div className={`${wrap} flex items-center gap-6`}>
        {heading && <span className="shrink-0 font-bold text-ink">مجال تدريبي {i + 1} من {n}</span>}
        <div className="flex flex-1 gap-1.5">{trainingCards.map((c, k) => (
          <button key={c.track} type="button" onClick={() => goTo(k)} aria-label={`عرض ${c.title}`} aria-current={i === k} className="group flex-1 py-3">
            <span className={`block h-1.5 rounded-full transition-colors duration-500 ${k <= i ? 'bg-gold' : 'bg-line group-hover:bg-mist'}`} />
          </button>))}</div>
      </div>
    </section>
  )
}
