import { Link } from 'react-router-dom'
import { KHDA, identity, regional, tracks } from '../data/instituteData'
import { Btn, FramedImg, body14, card, H2, Img, Section, wrap } from '../components/ui'

export default function Home() {
  return (<>
    <section className="bg-canvas"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24 lg:grid-cols-[1fr_1.45fr]">
      <div>
        <h1 className="text-4xl font-bold leading-[1.5] md:text-5xl">نستشرف التحولات العالمية..<br /><span className="text-[#8A6A1F]">ونصنع مستقبلاً إستراتيجياً</span></h1>
        <h2 className="mt-4 text-2xl font-bold leading-[1.7] text-[#241B17] md:text-2xl">نصنع المعرفة ، نطوّر القدرات ، نقود التحوّل نحو المستقبل</h2>
        <p className={`mt-5 ${body14}`}>منظومة متكاملة من البرامج التدريبية المهنية والخدمات التعليمية المتخصصة ، لتمكين الأفراد والمؤسسات من بناء الكفاءات ، وتعزيز التميز المهني والقيادي ، وتطوير القدرات الاستراتيجية لمواكبة التحولات العالمية وصناعة مستقبل أكثر تأثيرًا.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/qualifications">تصفح مجالات التدريب</Btn><Btn to="/about#overview" ghost>نبذة عن المعهد</Btn></div></div>
      <FramedImg src="/assets/1.jpeg" alt="رؤية المعهد" ratio="aspect-[16/9]" /></div></section>
    <section className="border-y border-line bg-paper"><div className={`${wrap} flex flex-wrap items-center justify-center gap-6 py-8 md:gap-10`}>
      {identity.map((x) => (
        <Link key={x.id} to={`/vision#${x.id}`} aria-label={x.t} title={x.t} className="group block w-32 sm:w-40 md:w-44">
          <div className="relative rounded-full bg-gradient-to-br from-[#FFF0B8] via-[#D9A43A] to-[#A97120] p-1.5 shadow-soft transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.04]">
            <div className="pointer-events-none absolute inset-[3px] z-10 rounded-full border border-[#FFF8DE]/90" />
            <Img src={x.img} alt={x.t} className="aspect-square w-full rounded-full object-cover" /></div></Link>))}</div></section>
    <Section alt><div className="grid items-center gap-8 lg:grid-cols-[1.8fr_1fr]">
      <FramedImg src="/assets/2.jpeg" alt="اجتماع حول الإستراتيجيات الإقليمية" ratio="aspect-[16/10]" />
      <div><h2 className="mb-5 text-3xl font-bold leading-[1.6] md:text-4xl">مفهوم الإستراتيجيات<br /><span className="text-[#C99A3E]">الإقليمية</span></h2>
        <div className="flex items-center rounded-sm border border-[#E9B93A] bg-[#FBDB75] p-6 lg:min-h-[21rem]"><p className={`${body14} text-ink`}>{regional.intro}</p></div>
        <div className="mt-6 flex justify-end"><Btn to="/regional-strategies">تصفح المزيد</Btn></div></div></div></Section>
    <Section><H2>مؤهلات وبرامج مميزة</H2>
      <div className="grid gap-5 md:grid-cols-2">{tracks.slice(0, 4).map((t) => (
        <Link key={t.id} to={`/qualifications?track=${t.id}`} className={`${card} hover:border-bronze`}><span className="text-sm font-semibold text-bronze">{t.n}</span><h3 className="text-lg font-bold">{t.title}</h3><p className="mt-1">{t.items.slice(0, 3).join('، ')}…</p></Link>))}</div>
      <div className="mt-8"><Btn to="/qualifications">عرض جميع المؤهلات والبرامج</Btn></div></Section>
    <Section alt><div className="grid gap-5 md:grid-cols-2">
      <div className={`${card} border-bronze`}><h3 className="font-bold">تدريب مهني ودعم تعليمي معتمد في دبي</h3><p>رقم تصريح هيئة المعرفة والتنمية البشرية (KHDA): <b className="text-ink">{KHDA}</b></p></div>
      <div className="rounded-lg bg-slate p-6 text-white"><h3 className="mb-2 text-xl font-bold text-white">ابدأ رحلتك المهنية معنا</h3><p className="mb-4 text-white/80">أرسل استفسارك وسنعود إليك.</p><Btn to="/contact">تواصل معنا</Btn></div></div></Section>
  </>)
}