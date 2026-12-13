import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { tracks, trainingCards } from '../data/instituteData'
import { wrap } from './ui'

// أيقونات خطية مطابقة للنسخة الإنجليزية (viewBox 48)
const icons: Record<string, ReactNode> = {
  regional: <><circle cx="24" cy="24" r="18" /><path d="M6 24h36M24 6c8 8 8 28 0 36M24 6c-8 8-8 28 0 36M10 14h28M10 34h28" /></>,
  business: <><rect x="7" y="14" width="34" height="26" rx="4" /><path d="M17 14v-4a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4M7 25h34M20 25v4h8v-4" /></>,
  finance: <path d="M7 40V27M18 40V16M29 40V22M40 40V8M4 40h41M7 19l11-8 11 6 11-10M33 7h7v7" />,
  compliance: <path d="M24 5v36M8 12h32M8 12l-6 15h12L8 12ZM40 12l-6 15h12L40 12ZM13 41h22M24 5l-4 4h8l-4-4Z" />,
  innovation: <><rect x="11" y="11" width="26" height="26" rx="5" /><path d="M18 19h12M18 25h12M18 31h7M17 4v7M31 4v7M17 37v7M31 37v7M4 17h7M4 31h7M37 17h7M37 31h7" /></>,
  ai: <><path d="M24 6v7M24 35v7M6 24h7M35 24h7M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5" /><rect x="15" y="15" width="18" height="18" rx="5" /><path d="M19 21h10M19 27h10" /></>,
  leadership: <><path d="M24 6 8 14v11c0 9 6 14 16 17 10-3 16-8 16-17V14L24 6Z" /><path d="m16 24 5 5 11-12" /></>,
  law: <path d="M24 5v36M8 12h32M8 12 2 27h12L8 12ZM40 12l-6 15h12l-6-15ZM13 41h22" />,
  security: <><path d="m24 5 17 6v12c0 10-7 17-17 21C14 40 7 33 7 23V11l17-6Z" /><path d="m16 24 5 5 11-12" /></>,
  healthcare: <><circle cx="24" cy="24" r="18" /><path d="M24 13v22M13 24h22" /></>,
}
const itemsOf = (id: string) => tracks.find((t) => t.id === id)?.items ?? []

/**
 * شريط «مجالات التدريب» بتصميم النسخة الإنجليزية (معكوس لاتجاه RTL).
 * heading: إظهار عنوان القسم — focus: معرّف فئة يُنتقل إليها وتُفتح قائمتها — inquire: الرابط السفلي يفتح نموذج الاستفسار بدل صفحة المؤهلات
 */
export default function TrainingCarousel({ heading = true, focus, inquire = false }: { heading?: boolean; focus?: string | null; inquire?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const n = trainingCards.length

  const cards = () => Array.from(ref.current?.children ?? []) as HTMLElement[]
  // في RTL المرجع هو الحافة اليمنى: البطاقة الحالية هي الأقرب إليها
  const sync = () => {
    const el = ref.current
    if (!el) return
    if (Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 4) return setI(n - 1)
    const right = el.getBoundingClientRect().right
    let best = 0, dist = Infinity
    cards().forEach((c, k) => { const d = Math.abs(c.getBoundingClientRect().right - right); if (d < dist) { dist = d; best = k } })
    setI(best)
  }
  const goTo = (k: number, behavior: ScrollBehavior = 'smooth') => {
    const el = ref.current, c = cards()[Math.max(0, Math.min(n - 1, k))]
    if (el && c) el.scrollBy({ left: c.getBoundingClientRect().right - el.getBoundingClientRect().right, behavior })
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

  const arrow = 'absolute top-[44%] z-[3] grid h-[31px] w-[31px] -translate-y-1/2 place-items-center rounded-full border border-[#E5C26E] bg-gradient-to-br from-[#EAC45F] to-[#B77A11] font-serif text-2xl leading-none text-white shadow-[0_4px_12px_rgba(0,0,0,.2)] transition hover:scale-[1.08] disabled:cursor-default disabled:opacity-40 disabled:hover:scale-100'

  return (
    <section id="training" className="fs-training relative overflow-hidden border-y border-[#B17E28]/25 pb-[58px] pt-[76px]">
      <div className={`${wrap} relative z-[1] max-w-[1440px]`}>
        {heading && (
          <div className="mx-auto mb-[34px] flex items-end justify-between gap-7 border-b border-[#AB7A2A]/30 px-1.5 pb-[23px]">
            <div className="max-w-[760px]">
              <span className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-bold text-[#A36E16] before:h-0.5 before:w-7 before:bg-[#C08A28] before:content-['']"><span dir="ltr" className="tracking-[.2em]">FOREIGN STRATEGIC</span> · مسارات التعلم</span>
              <h2 className="mb-2.5 text-[clamp(32px,4vw,46px)] font-bold leading-[1.2] text-[#2B1A10]">مجالات <span className="text-[#BD851F]">التدريب</span></h2>
              <p className="max-w-[690px] text-[16px] leading-[1.75] text-[#6C5944]">مجالات تعلم متخصصة تعكس تركيز المعهد على الاستراتيجية العالمية والقدرات المهنية والتطوير المستقبلي.</p>
            </div>
            <div className="hidden h-[92px] w-28 shrink-0 flex-col items-center justify-center rounded-[4px_18px] border border-[#B3802A]/40 bg-gradient-to-br from-[#FFFAF0] to-[#F0DFBD] text-[#A9761C] shadow-[inset_0_0_0_5px_rgba(255,255,255,.45),0_8px_18px_rgba(72,47,17,.08)] sm:flex">
              <b dir="ltr" className="font-serif text-[37px] leading-[.95] tracking-[-.08em]">FS</b>
              <small dir="ltr" className="mt-2 text-[7px] font-bold tracking-[.12em]">LEARN · LEAD · ADVANCE</small>
            </div>
          </div>
        )}

        <div className="relative px-[25px] min-[600px]:px-[34px] min-[900px]:px-12">
          {/* RTL: السهم الأيمن للسابق، والأيسر للتالي */}
          <button type="button" aria-label="المجال السابق" onClick={() => goTo(i - 1)} disabled={i === 0} className={`${arrow} start-0`}><span dir="ltr">›</span></button>
          <div ref={ref} onScroll={sync} tabIndex={0} aria-label="مجالات التدريب" className="fs-track flex snap-x snap-mandatory items-stretch gap-[18px] overflow-x-auto overflow-y-hidden scroll-smooth px-[3px] pb-6 pt-2">
            {trainingCards.map((c, k) => {
              const items = itemsOf(c.track)
              const to = inquire ? `/contact?program=${encodeURIComponent(c.title)}` : `/qualifications?track=${c.track}`
              return (
                <article key={c.track} id={`course-${c.track}`} className="fs-card group relative isolate flex min-h-[315px] shrink-0 basis-full snap-start flex-col items-start overflow-hidden rounded-[5px_16px] border border-[#B1802F]/30 bg-[linear-gradient(155deg,#FFFDF8_0%,#F8EFDF_100%)] px-[19px] pb-[18px] pt-[21px] text-[#2B1A10] shadow-[0_7px_18px_rgba(59,38,15,.09),inset_0_1px_0_rgba(255,255,255,.9)] transition-[transform,box-shadow,border-color] duration-[280ms] hover:-translate-y-[7px] hover:border-[#C2933B] hover:shadow-[0_17px_30px_rgba(59,38,15,.15),inset_0_1px_0_#fff] motion-reduce:transition-none min-[600px]:min-h-[325px] min-[600px]:basis-[clamp(275px,42%,330px)] min-[600px]:px-6 min-[600px]:pb-[22px] min-[600px]:pt-[25px] min-[900px]:min-h-[340px] min-[900px]:basis-[clamp(285px,30%,350px)]">
                  {/* الرأس: الرقم يميناً والتصنيف يساراً */}
                  <div className="mb-5 flex w-full items-center justify-between gap-3">
                    <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-gradient-to-br from-[#D8AE4D] to-[#956014] font-[Arial,sans-serif] text-xs font-bold text-[#FFF8E8] shadow-[0_3px_8px_rgba(91,58,14,.2)]">{String(k + 1).padStart(2, '0')}</span>
                    <span className="text-[11.5px] font-bold text-[#A2762E]">{c.tag}</span>
                  </div>
                  <span className="mb-[18px] grid h-[58px] w-[58px] place-items-center rounded-[4px_15px] bg-gradient-to-br from-[#F9E9BF] to-[#EAD19A] text-[#B47A17] shadow-[inset_0_0_0_1px_rgba(178,124,29,.2)] transition-transform duration-300 group-hover:-translate-y-1">
                    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-[34px] w-[34px] fill-none stroke-current stroke-[2.3] [stroke-linecap:round] [stroke-linejoin:round]">{icons[c.track]}</svg>
                  </span>
                  <h3 className="mb-3 text-[21px] font-bold leading-[1.35] text-[#2D1B10] min-[600px]:text-[22px]">{c.title}</h3>
                  <p className="!text-start text-[14px] leading-[1.75] text-[#66533D] min-[600px]:text-[15px]">{c.desc}</p>

                  {c.more && <>
                    <details className="mt-[17px] w-full border-t border-[#AD7C2A]/25 [&[open]_summary_span]:rotate-45">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2.5 pt-[13px] text-[13px] font-bold leading-[1.4] text-[#986615] [&::-webkit-details-marker]:hidden">
                        {c.more}
                        <span aria-hidden="true" className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[#B78325] text-base leading-none text-white transition-transform duration-200">＋</span>
                      </summary>
                      <ul className="mt-[13px] grid grid-cols-2 gap-x-[13px] gap-y-[7px]">
                        {items.map((x) => <li key={x} className="relative ps-[11px] text-[12px] leading-[1.5] text-[#64513B] before:absolute before:start-0 before:top-[.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#C28E2C] before:content-['']">{x}</li>)}
                      </ul>
                    </details>
                    <Link to={to} className="mt-3 block text-[15.5px] font-bold text-[#2B1A10] transition-colors hover:text-[#A36E16]">{inquire ? 'استفسر عن هذا البرنامج' : 'استكشف البرنامج الكامل'} <span aria-hidden="true">↖</span></Link>
                  </>}
                  <span className="mt-auto block pt-[22px] text-[11px] font-bold text-[#A17429]">{c.footer}</span>
                </article>
              )
            })}
          </div>
          <button type="button" aria-label="المجال التالي" onClick={() => goTo(i + 1)} disabled={i === n - 1} className={`${arrow} end-0`}><span dir="ltr">‹</span></button>
        </div>

        {/* العداد ونقاط التنقل */}
        <div className="mx-[25px] flex items-center justify-between gap-3.5 pt-[3px] text-[12px] font-bold text-[#725A3B] min-[600px]:mx-[34px] min-[900px]:mx-12">
          <span>المجال التدريبي {i + 1} من {n}</span>
          <div className="flex items-center gap-1.5">
            {trainingCards.map((c, k) => (
              <button key={c.track} type="button" onClick={() => goTo(k)} aria-label={`عرض المجال التدريبي ${k + 1}`} aria-current={i === k}
                className={`h-[7px] rounded-full transition-all duration-300 ${i === k ? 'w-[19px] bg-[#B98424]' : 'w-[7px] bg-[#D5C29F] hover:bg-[#B98424]/60'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
