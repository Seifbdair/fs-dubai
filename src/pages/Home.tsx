import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import { KHDA, identity, regional } from '../data/instituteData'
import Orbit from '../components/Orbit'
import TrainingCarousel from '../components/Training Carousel'
import { Btn, H2, Photo, Section, wrap } from '../components/ui'

// نص يضيء كلمة بعد كلمة مع التمرير
function LitText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')
  const [lit, setLit] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setLit(words.length); return }
    const on = () => {
      const r = ref.current?.getBoundingClientRect()
      if (r) setLit(Math.round(Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.2))) * words.length))
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <p ref={ref} className="text-[1.45rem] font-bold leading-[1.95] text-ink md:text-[2.1rem] md:leading-[1.85]">
    {words.map((w, k) => <span key={k} className={`transition-opacity duration-500 ${k < lit ? 'opacity-100' : 'opacity-25'}`}>{w} </span>)}</p>
}

// ثلاث لوحات تتمدد عند المرور: الرؤية والرسالة والقيم
function IdentityPanels() {
  const [on, setOn] = useState(0)
  return (
    <div className="flex flex-col gap-4 md:h-[560px] md:flex-row">
      {identity.map((x, k) => (
        <Link key={x.id} to={`/vision#${x.id}`} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}
          className={`group relative min-h-[600px] overflow-hidden rounded-[2.2rem] bg-black ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:min-h-0 md:basis-0 ${on === k ? 'md:grow-[2.3]' : 'md:grow'}`}>
          <img src={x.img} alt="" loading="lazy" className={`absolute left-1/2 top-3 h-auto w-[min(100%,300px)] -translate-x-1/2 transition-opacity duration-700 [mask-image:radial-gradient(50%_50%_at_50%_50%,#000_86%,transparent)] ${on === k ? '' : 'md:opacity-70'}`} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/85 to-transparent p-7 pt-10">
            <h3 className="flex items-center justify-between gap-3 text-3xl">{x.t}<ArrowUpLeft className="shrink-0 text-gold transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" /></h3>
            <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on === k ? 'md:grid-rows-[1fr] md:opacity-100' : 'md:grid-rows-[0fr] md:opacity-0'}`}><p className="max-w-md overflow-hidden text-[1.08rem] text-[#D5DEF5]"><span className="block pt-3">{x.d}</span></p></div>
          </div>
        </Link>))}
    </div>
  )
}

export default function Home() {
  return (<>
    <section className="sky dark-band relative flex min-h-[640px] flex-col overflow-hidden pt-28 md:h-[100svh] md:max-h-[1000px] md:pt-[118px]">
      <div className="relative z-[1] mx-auto max-w-5xl px-5 text-center">
        <h1 className="metal pb-1 text-[min(7.2vw,2.9rem)] leading-[1.35] md:text-[clamp(2.8rem,4.9vw,4.7rem)] md:leading-[1.28]">نستشرف التحولات العالمية..<br />ونصنع مستقبلاً إستراتيجياً</h1>
        <p className="mt-3 text-[1rem] text-[#D5DEF5] md:text-[1.3rem]">نصنع المعرفة، نطوّر القدرات، نقود التحوّل نحو المستقبل</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3 max-md:gap-2 max-md:[&_.btn]:px-4 max-md:[&_.btn]:text-[.95rem]"><Btn to="/qualifications">تصفح مجالات التدريب</Btn><Btn to="/about#overview" ghost>نبذة عن المعهد</Btn></div>
      </div>
      <div className="relative mt-14 h-[330px] md:mt-6 md:h-auto md:min-h-0 md:flex-1 md:pb-6"><Orbit /></div>
    </section>

    <Section>
      <H2>مفهوم الإستراتيجيات الإقليمية</H2>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div><LitText text={regional.full} /><div className="mt-9"><Btn to="/regional-strategies">تعرّف على الأبعاد السبعة</Btn></div></div>
        <Photo src="/assets/2.jpeg" alt="اجتماع حول الإستراتيجيات الإقليمية" />
      </div>
    </Section>

    <Section dark><IdentityPanels /></Section>

    <TrainingCarousel />

    <section className="dark-band relative overflow-hidden">
      {/* الصورة كاملة بنسبتها الأصلية، والمحتوى أسفلها فوق تدرج داكن */}
      <img src="/assets/1.jpeg" alt="قاعة اجتماعات المعهد" loading="lazy" className="aspect-[1376/768] w-full" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[62%] bg-gradient-to-t from-night via-night/80 to-transparent md:block" />
      <div className={`${wrap} relative grid items-end gap-10 py-12 md:-mt-[250px] md:grid-cols-[1.4fr_1fr] md:pb-16 md:pt-0`}>
        <div><h2 className="metal pb-2 text-[2.6rem] md:text-[4rem]">ابدأ رحلتك المهنية معنا</h2>
          <p className="mb-8 mt-2 text-xl text-[#D5DEF5]">أرسل استفسارك وسنعود إليك.</p><Btn to="/contact">تواصل معنا</Btn></div>
        <Link to="/accreditation" className="glass block rounded-[2rem] p-8 transition hover:border-gold">
          <span className="text-lg">تدريب مهني ودعم تعليمي معتمد في دبي</span>
          <b className="my-1 block text-6xl leading-tight text-goldHi">{KHDA}</b>
          <span>رقم تصريح هيئة المعرفة والتنمية البشرية (KHDA)</span></Link>
      </div>
    </section>
  </>)
}
