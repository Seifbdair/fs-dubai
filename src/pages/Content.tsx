import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import * as D from '../data/instituteData'
import { FramedImg, Btn, body14, SocialIcons, card, H2, Img, Modal, PageHead, Section } from '../components/ui'

export function About() {
  return (<><PageHead title="من نحن" sub="معهد خدمات الدعم التعليمي والتدريب المهني في دبي." />
    <Section><div className="grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]"><FramedImg src="/assets/3.jpeg" alt="قاعة المؤتمرات" ratio="auto" />
      <p className={body14}>يلتزم معهد الإستراتيجيات الإقليمية للخدمات التعليمية بتطوير الكفاءات المهنية في قطاع الرعاية الصحية ومجالات الإدارة من خلال التفكير الاستراتيجي، والتدريب المبتكر، والمنهجيات الاستشرافية لإدارة الرعاية الصحية.</p></div></Section>
    <Section alt><H2>الرؤية والرسالة والفلسفة</H2><div className="grid gap-5 md:grid-cols-2">{D.aboutModal.map((a) => <div key={a.t} className={card}><h3 className="font-bold">{a.t}</h3><p>{a.d}</p></div>)}</div></Section>
    <Section><H2>المحاور الاستراتيجية</H2><div className="mb-8 grid gap-5 md:grid-cols-2">{D.pillars.map((p) => <div key={p} className={`${card} border-s-4 border-s-bronze text-xl font-bold text-ink`}>{p}</div>)}</div>
      <H2>القيم التعليمية</H2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{D.values.map((v) => <div key={v} className={card}>{v}</div>)}</div></Section></>)
}

export function Qualifications() {
  const [sp, setSp] = useSearchParams()
  const [q, setQ] = useState('')
  const cat = sp.get('track') ?? 'all'
  const list = useMemo(() => D.tracks.filter((t) => (cat === 'all' || t.id === cat) && (t.title + t.items.join(' ')).includes(q.trim())), [q, cat])
  return (<><PageHead title="المؤهلات والبرامج التدريبية" sub="سبعة مجالات تدريبية: ابحث، صفِّ، واطّلع على التفاصيل." />
    <Section><label className="mb-5 block max-w-md"><span className="sr-only">بحث</span><div className="relative"><Search size={18} className="absolute start-3 top-3.5" />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن برنامج أو موضوع" className="w-full rounded-md border border-line bg-paper py-3 pe-3 ps-10" /></div></label>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">{[{ id: 'all', title: 'الكل' }, ...D.tracks].map((t) => (
        <button key={t.id} role="tab" aria-selected={cat === t.id} onClick={() => setSp(t.id === 'all' ? {} : { track: t.id })}
          className={`rounded-full border px-4 py-1.5 text-sm ${cat === t.id ? 'border-bronze bg-bronze text-slate' : 'border-line bg-paper hover:border-bronze'}`}>{t.title}</button>))}</div>
      {!list.length && <p className="py-10 text-center">لا توجد برامج مطابقة. جرّب كلمات أخرى أو اختر «الكل».</p>}
      <div className="grid gap-5">{list.map((t) => (
        <details key={t.id} open={cat === t.id} className={`${card} group`}><summary className="cursor-pointer list-none">
          <span className="text-sm font-semibold text-bronze">{t.n}{t.featured && ' · برنامج مميز'}</span><h3 className="text-xl font-bold">{t.title}</h3></summary>
          <ul className="my-4 grid list-inside list-disc gap-1 sm:grid-cols-2">{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <Btn to={`/contact?program=${encodeURIComponent(t.title)}`}>استفسر عن هذا البرنامج</Btn></details>))}</div></Section></>)
}

export function Healthcare() {
  return (<><PageHead title="التدريب الصحي" sub="التفكير الاستراتيجي لمشهد رعاية صحية متغير" />
    <Section><H2>ثمانية تخصصات</H2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{D.healthcare.map((h, i) => (
      <div key={h} className={`${card} transition-colors hover:border-bronze`}><span className="text-bronze">0{i + 1}</span><p className="font-semibold text-ink">{h}</p></div>))}</div></Section>
    <Section alt><H2>منهج FS الاستراتيجي للرعاية الصحية</H2>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{D.approach.map((a, i) => <li key={a} className="relative rounded-lg border border-line bg-paper p-5 lg:after:absolute lg:after:-start-3 lg:after:top-1/2 lg:after:h-px lg:after:w-3 lg:after:bg-bronze last:after:hidden">
        <span className="text-xl font-bold text-bronze">0{i + 1}</span><p className="font-semibold text-ink">{a}</p></li>)}</ol>
      <p className="mt-4 text-sm">دورة متصلة: تعود المرحلة الخامسة لتغذي المرحلة الأولى.</p><div className="mt-6"><Btn to="/contact?program=الاستراتيجيات الخارجية للرعاية الصحية">استفسر عن التدريب الصحي</Btn></div></Section></>)
}

export function Accreditation() {
  return (<><PageHead title="الاعتماد والجودة" sub="ترخيص رسمي في دبي، الإمارات العربية المتحدة." />
    <Section><div className="grid gap-5 md:grid-cols-3">
      <div className={`${card} border-bronze`}><h3 className="font-bold">تصريح هيئة المعرفة والتنمية البشرية (KHDA)</h3><p className="my-3 text-4xl font-bold text-bronze">{D.KHDA}</p><p className="text-sm">تأكد من التصريح عبر القنوات الرسمية للهيئة.</p></div>
      <div className={card}><h3 className="font-bold">معايير الجودة الأكاديمية</h3><p>مراجعة دورية للبرامج ومخرجات التعلم بما يدعم برامج موثوقة ومعترفاً بها.</p></div>
      <div className={card}><h3 className="font-bold">الحوكمة المؤسسية</h3><p>سياسات واضحة للامتثال والنزاهة والشكاوى وخصوصية البيانات.</p></div></div></Section></>)
}

export function Partners() {
  return (<><PageHead title="الشركاء الاستراتيجيون" sub="شراكات تعاونية لتعزيز التعلم والابتكار وتطوير القطاعات." />
    <Section><div className="grid gap-5 md:grid-cols-3">{D.partnerModels.map((p) => <div key={p.t} className={card}><h3 className="font-bold">{p.t}</h3><p>{p.d}</p></div>)}</div>
      <div className="mt-8"><Btn to={`/contact?program=${encodeURIComponent('شراكة استراتيجية')}`}>اقترح شراكة</Btn></div></Section></>)
}

export function HumanCapital() {
  const { hash } = useLocation()
  const [tab, setTab] = useState(hash.slice(1) || 'founder')
  useEffect(() => { if (hash) setTab(hash.slice(1)) }, [hash])
  const cur = D.hcPeople.find((p) => p.id === tab) ?? D.hcPeople[0]
  return (<><PageHead title="رأس المال البشري" />
    <Section><div className="mb-6 flex flex-wrap gap-2" role="tablist">{D.hcPeople.map((p, i) => (
      <button key={p.id} role="tab" aria-selected={cur.id === p.id} onClick={() => setTab(p.id)}
        className={`rounded-md border px-5 py-2 ${cur.id === p.id ? 'border-bronze bg-bronze text-slate' : 'border-line bg-paper'}`}>0{i + 1} {p.t}</button>))}</div>
      <div className={card}><h2 className="mb-2 text-2xl font-bold">{cur.t}</h2><p>{cur.d}</p></div></Section></>)
}

export function Media() {
  const [cat, setCat] = useState('الكل')
  const [open, setOpen] = useState<typeof D.articles[0] | null>(null)
  return (<><PageHead title="المركز الإعلامي" />
    <Section><div className="mb-8 flex flex-wrap gap-2">{['الكل', ...D.media].map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
      className={`rounded-full border px-4 py-1.5 text-sm ${cat === c ? 'border-bronze bg-bronze text-slate' : 'border-line bg-paper'}`}>{c}</button>)}</div>
      <div className="grid gap-5 md:grid-cols-3">{D.articles.filter((a) => cat === 'الكل' || a.cat === cat).map((a) => (
        <button key={a.id} onClick={() => setOpen(a)} className={`${card} text-start hover:border-bronze`}><span className="text-xs text-bronze">{a.cat}</span><h3 className="font-bold">{a.t}</h3><p className="text-sm">{a.d}</p></button>))}</div></Section>
    <Modal open={!!open} onClose={() => setOpen(null)} title={open?.t ?? ''}><p className="mb-2 text-sm text-bronze">{open?.cat}</p><p>{open?.body}</p></Modal></>)
}

export function Resources() {
  const [policy, setPolicy] = useState(false)
  return (<><PageHead title="المصادر والسياسات" />
    <Section><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{D.resources.map((r) => {
      const inner = <><h3 className="font-bold">{r}</h3><p className="text-sm">{D.resourceDesc[r]}</p></>
      return r === 'السياسات المؤسسية' ? <button key={r} onClick={() => setPolicy(true)} className={`${card} text-start hover:border-bronze`}>{inner}</button>
        : <Link key={r} to="/contact" className={`${card} hover:border-bronze`}>{inner}</Link>})}</div>
      <div className="mt-10"><SocialIcons size={26} className="gap-5 text-ink" /></div></Section>
    <Modal open={policy} onClose={() => setPolicy(false)} title="السياسات المؤسسية"><ul className="list-inside list-disc space-y-2">{D.policies.map((p) => <li key={p}>{p}</li>)}</ul></Modal></>)
}

export function RegionalStrategies() {
  return (<><PageHead title="مفهوم الإستراتيجيات الإقليمية" />
    <Section><div className="space-y-5"><p className={body14}>{D.regional.full}</p><p className={body14}>{D.regional.second}</p></div></Section>
    <Section alt><H2>الأبعاد الرئيسية للإستراتيجيات الإقليمية</H2>
      <ol className="space-y-3">{D.regional.dims.map(([t, d], i) => (
        <li key={t} className={`${card} flex gap-4`}><span className="font-bold text-[#8A6A1F]">{i + 1}.</span><p className={body14}><b className="text-ink">{t}</b> : {d}</p></li>))}</ol>
      <div className="mx-auto mt-8 w-full max-w-3xl"><FramedImg src="/assets/4.png" alt="غرفة عمليات ومتابعة دولية" ratio="aspect-[16/9]" /></div></Section></>)
}