import { Link } from 'react-router-dom'
import { KHDA, strengths, tracks } from '../data/instituteData'
import { Btn, card, H2, Img, Section, wrap } from '../components/ui'

export default function Home() {
  return (<>
    <section className="bg-canvas"><div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
      <div><h1 className="text-4xl font-bold leading-[1.5] md:text-5xl">نستشرف التحولات العالمية.. ونصنع مستقبلاً استراتيجياً.</h1>
        <p className="mt-5 text-lg">برامج تدريبية مهنية ودعم تعليمي متكامل لتعزيز المهارات العملية، وتطوير القدرات الاستراتيجية، وتأهيل الأفراد والمؤسسات لعالم متغير.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/qualifications">استكشف مجالات التدريب</Btn><Btn to="/about" ghost>اكتشف معهدنا</Btn></div></div>
      <Img src="/assets/123456.webp" alt="رؤية المعهد" className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft" /></div></section>
    <section className="border-y border-line bg-white"><div className={`${wrap} grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4`}>
      {strengths.map((s) => <p key={s} className="border-bronze text-center font-semibold text-ink lg:border-s lg:px-4">{s}</p>)}</div></section>
    <Section><div className="grid items-center gap-8 md:grid-cols-2"><Img src="/assets/1234.jpg" alt="قاعة المؤتمرات" className="aspect-[4/3] w-full rounded-lg object-cover" />
      <div className={card}><H2>عن الإستراتيجيات الإقليمية</H2><p className="mb-6">يلتزم المعهد بتطوير الكفاءات المهنية في قطاع الرعاية الصحية ومجالات الإدارة من خلال التفكير الاستراتيجي، والتدريب المبتكر، والمنهجيات الاستشرافية.</p><Btn to="/about" ghost>اعرف المزيد عنا</Btn></div></div></Section>
    <Section alt><H2>مؤهلات وبرامج مميزة</H2>
      <div className="grid gap-5 md:grid-cols-2">{tracks.slice(0, 4).map((t) => (
        <Link key={t.id} to={`/qualifications?track=${t.id}`} className={`${card} hover:border-bronze`}><span className="text-sm font-semibold text-bronze">{t.n}</span><h3 className="text-lg font-bold">{t.title}</h3><p className="mt-1 text-sm">{t.items.slice(0, 3).join('، ')}…</p></Link>))}</div>
      <div className="mt-8"><Btn to="/qualifications">عرض جميع المؤهلات والبرامج</Btn></div></Section>
    <Section><div className="grid gap-5 md:grid-cols-2">
      <div className={`${card} border-bronze`}><h3 className="font-bold">تدريب مهني ودعم تعليمي معتمد في دبي</h3><p>رقم تصريح هيئة المعرفة والتنمية البشرية (KHDA): <b className="text-ink">{KHDA}</b></p></div>
      <div className="rounded-lg bg-slate p-6 text-white"><h3 className="mb-2 text-xl font-bold text-white">ابدأ رحلتك المهنية معنا</h3><p className="mb-4 text-white/80">أرسل استفسارك وسنعود إليك.</p><Btn to="/contact">تواصل معنا</Btn></div></div></Section>
  </>)
}
