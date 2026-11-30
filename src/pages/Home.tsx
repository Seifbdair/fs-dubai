import { Link } from 'react-router-dom'
import { KHDA, regional, strengths, tracks } from '../data/instituteData'
import { Btn, FramedImg, body14, card, H2, Img, Section, wrap } from '../components/ui'

export default function Home() {
  return (<>
    <section className="bg-canvas"><div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
      <div>
        <h1 className="text-4xl font-bold leading-[1.5] md:text-5xl">نستشرف التحولات العالمية..<br /><span className="text-[#8A6A1F]">ونصنع مستقبلاً إستراتيجياً</span></h1>
        <h2 className="mt-4 text-2xl font-bold leading-[1.7] text-[#241B17] md:text-3xl">نصنع المعرفة ، نطوّر القدرات ، نقود التحوّل نحو المستقبل</h2>
        <p className={`mt-5 ${body14}`}>منظومة متكاملة من البرامج التدريبية المهنية والخدمات التعليمية المتخصصة ، لتمكين الأفراد والمؤسسات من بناء الكفاءات ، وتعزيز التميز المهني والقيادي ، وتطوير القدرات الاستراتيجية لمواكبة التحولات العالمية وصناعة مستقبل أكثر تأثيرًا.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Btn to="/qualifications">تصفح مجالات التدريب</Btn><Btn to="/about" ghost>نبذة عن المعهد</Btn></div></div>
      <FramedImg src="/assets/1.jpeg" alt="رؤية المعهد" ratio="aspect-[16/9]" /></div></section>
    <section className="border-y border-line bg-paper"><div className={`${wrap} grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4`}>
      {strengths.map((s) => <p key={s} className="border-bronze text-center font-semibold text-ink lg:border-s lg:px-4">{s}</p>)}</div></section>
    <Section><div className="grid items-center gap-8 lg:grid-cols-2">
      <FramedImg src="/assets/2.jpeg" alt="اجتماع حول الإستراتيجيات الإقليمية" ratio="aspect-[16/10]" />
      <div><h2 className="mb-5 text-3xl font-bold leading-[1.5] md:text-4xl">مفهوم الإستراتيجيات<br /><span className="text-[#B58938]">الإقليمية</span></h2>
        <div className="space-y-4 rounded-lg border border-bronze/60 bg-bronze/15 p-6"><p className={body14}>{regional.full}</p><p className={body14}>{regional.second}</p></div></div></div></Section>
    <Section alt><H2>الأبعاد الرئيسية للإستراتيجيات الإقليمية</H2>
      <ol className="mb-10 space-y-3">{regional.dims.map(([t, d], i) => (
        <li key={t} className={`${card} flex gap-4`}><span className="font-bold text-[#8A6A1F]">{i + 1}.</span><p className={body14}><b className="text-ink">{t}</b> : {d}</p></li>))}</ol>
      <div className="mx-auto w-full max-w-3xl">
  <FramedImg src="/assets/4.png" alt="فريق تحليل الخرائط والبيانات" ratio="aspect-[16/9]" />
</div></Section>
    
    <Section><H2>مؤهلات وبرامج مميزة</H2>
      <div className="grid gap-5 md:grid-cols-2">{tracks.slice(0, 4).map((t) => (
        <Link key={t.id} to={`/qualifications?track=${t.id}`} className={`${card} hover:border-bronze`}><span className="text-sm font-semibold text-bronze">{t.n}</span><h3 className="text-lg font-bold">{t.title}</h3><p className="mt-1 text-sm">{t.items.slice(0, 3).join('، ')}…</p></Link>))}</div>
      <div className="mt-8"><Btn to="/qualifications">عرض جميع المؤهلات والبرامج</Btn></div></Section>
    <Section alt><div className="grid gap-5 md:grid-cols-2">
      <div className={`${card} border-bronze`}><h3 className="font-bold">تدريب مهني ودعم تعليمي معتمد في دبي</h3><p>رقم تصريح هيئة المعرفة والتنمية البشرية (KHDA): <b className="text-ink">{KHDA}</b></p></div>
      <div className="rounded-lg bg-slate p-6 text-white"><h3 className="mb-2 text-xl font-bold text-white">ابدأ رحلتك المهنية معنا</h3><p className="mb-4 text-white/80">أرسل استفسارك وسنعود إليك.</p><Btn to="/contact">تواصل معنا</Btn></div></div></Section>
  </>)
}