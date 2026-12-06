import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import * as D from '../data/instituteData'
import { FramedImg, Btn, body14, SocialIcons, card, H2, Img, Modal, PageHead, Section } from '../components/ui'

const aboutAreas = [
  ['الإستراتيجيات والعلاقات الدولية', 'فهم التحولات الجيوسياسية والاقتصادية وتطوير الرؤى الاستراتيجية.'],
  ['الدراسات المستقبلية والاستشراف الاستراتيجي', 'تحليل الاتجاهات واستشراف الفرص والتحديات المستقبلية.'],
  ['إدارة الأعمال والقيادة', 'تطوير المهارات القيادية والإدارية وتعزيز الأداء المؤسسي.'],
  ['المالية والمحاسبة', 'الإدارة المالية والتحليل المالي والمعايير المحاسبية الدولية.'],
  ['الحوكمة والامتثال', 'التشريعات والرقابة المؤسسية وإدارة المخاطر ومكافحة غسل الأموال.'],
  ['التكنولوجيا والذكاء الاصطناعي', 'توظيف التقنيات الحديثة والذكاء الاصطناعي في تطوير الأعمال والمؤسسات.'],
  ['التدريب والتطوير المهني', 'إعداد الكفاءات البشرية ورفع مستوى الأداء والتميز المهني.'],
]

export function About() {
  const h = 'text-2xl font-bold'
  const pic = 'mx-auto w-full max-w-2xl'
  return (<><PageHead title="من نحن" sub="معهد خدمات الدعم التعليمي والتدريب المهني في دبي." />
    <Section alt tight><div id="overview" className="mx-auto max-w-4xl scroll-mt-28 space-y-6">
      <h2 className="text-3xl font-bold">نبذة عن المعهد</h2>
      <h2 className={h}>المؤهلات الأكاديمية والخبرات المهنية</h2>
      <p className={body14}>ينطلق المعهد من رؤية مؤسسه ، المستندة إلى خلفية أكاديمية ومهنية راسخة ، اكتسبها من خلال التعليم العالي في عدد من المؤسسات الجامعية المرموقة في دولة الإمارات العربية المتحدة ، وفي مقدمتها الجامعة البريطانية في دبي ، بما تتميز به من مكانة أكاديمية وتوجه علمي ومخرجات تعليمية متخصصة.</p>
      <h2 className={h}>فريق إداري وهيئة تدريبية متميزة</h2>
      <p className={body14}>ويستند المعهد في توجهه المؤسسي إلى الخبرات العلمية والمهنية لكفاءات وخريجين من مستويات تأهيل أكاديمي ومهني متقدمة ، ممن يحملون مؤهلات علمية معتمدة في دولة الإمارات العربية المتحدة ، إلى جانب فريق إداري وهيئة تدريبية تضم متخصصين مؤهلين وحاصلين على مجموعة من الشهادات المهنية والاعتمادات الدولية ، من أبرزها:</p>
      <p dir="ltr" className="text-center font-serif text-2xl text-ink">PMP – IFRS – CISA – CIB – MBA – AML, ICAS – TOT</p>
      <div className={pic}><FramedImg src="/assets/Picture12.png" alt="فريق المعهد في اجتماع عمل" ratio="auto" /></div>
      <h2 className={h}>الاشتراكات الدولية والعضويات المهنية</h2>
      <p className={body14}>كما يستفيد المعهد من شبكة واسعة من الخبرات والعضويات المهنية المرتبطة بمنظمات وهيئات تخصصية مرموقة في الولايات المتحدة الأمريكية وأوروبا وأستراليا والشرق الأوسط ودول مجلس التعاون الخليجي ، الأمر الذي يعزز ارتباط برامجه التدريبية بالممارسات المهنية المعاصرة والمعايير والتوجهات الدولية.</p>
      <p className={body14}>ويعكس هذا التنوع الأكاديمي والمهني التزام المعهد بتوفير بيئة تعليمية وتدريبية تستند إلى المعرفة المتخصصة ، والخبرة التطبيقية ، والكفاءة المهنية ، بما يدعم جودة مخرجاته ويعزز ثقة المستفيدين من خدماته.</p>
      <div className={pic}><FramedImg src="/assets/Picture22.png" alt="لقاء مهني في بيئة عمل حديثة" ratio="auto" /></div>
      <h2 className={h}>نبذة مهنية</h2>
      <p className={body14}>يُعد معهد الاستراتيجيات الإقليمية للخدمات التعليمية مؤسسة متخصصة في تقديم الخدمات التعليمية والتدريبية والتطوير المهني ، ويهدف إلى تطوير القدرات المهنية وتعزيز الكفاءات القيادية من خلال منظومة متكاملة من البرامج المتخصصة التي تجمع بين المعرفة الأكاديمية والتطبيقات العملية وفهم التحولات الاقتصادية والتكنولوجية والتنظيمية.</p>
      <p className={body14}>ينطلق المعهد من رؤية تستشرف مستقبل التعليم والتدريب في ظل المتغيرات العالمية ، ومواكبة التحولات الاقتصادية والتكنولوجية والتنظيمية التي تشكل ملامح المستقبل . كما يركز على تقديم برامج تعليمية وتدريبية تستجيب لمتطلبات بيئات الأعمال الحديثة ، وتدعم الأفراد والمؤسسات في بناء قدراتهم على التحليل والتخطيط وصناعة القرار.</p>
      <h3 className="text-xl font-bold">ويركز المعهد على مجموعة من المجالات المهنية والتخصصية ، تشمل:</h3>
      <ol className="space-y-3">{aboutAreas.map(([t, d], i) => (
        <li key={t} className={`${card} flex gap-4`}><span className="font-bold text-[#8A6A1F]">{i + 1}.</span><p className={body14}><b className="text-ink">{t}</b> : {d}</p></li>))}</ol>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{aboutAreas.map(([t], i) => (
        <div key={t} className="overflow-hidden rounded-lg border border-line bg-paper shadow-soft"><Img src={`/assets/Picture${i + 1}.png`} alt={t} className="h-auto w-full" /></div>))}</div>
      <p className={body14}>ويتبنى المعهد نهجاً تعليمياً قائماً على ربط المعرفة بالممارسة ، والاستفادة من الخبرات المهنية وأفضل الممارسات ، وتطوير محتوى تدريبي يواكب المستجدات العالمية ويعزز القدرة على التعامل مع التحديات واستثمار الفرص.</p>
      <p className={body14}>ومن خلال شراكاته المهنية والتعليمية وتوجهه نحو الابتكار وتبادل المعرفة ، يسعى المعهد إلى الإسهام في إعداد كوادر مؤهلة وقيادات قادرة على استيعاب المتغيرات ، واستشراف المستقبل ، وتحقيق التميز المهني والمؤسسي.</p>
      <FramedImg src="/assets/Picture10.png" alt="اجتماع استراتيجي حول الخرائط والشراكات" ratio="auto" />
    </div></Section>
   </>)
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
      <p className="mt-4">دورة متصلة: تعود المرحلة الخامسة لتغذي المرحلة الأولى.</p><div className="mt-6"><Btn to="/contact?program=الاستراتيجيات الخارجية للرعاية الصحية">استفسر عن التدريب الصحي</Btn></div></Section></>)
}

export function Accreditation() {
  return (<><PageHead title="الاعتماد والجودة" sub="ترخيص رسمي في دبي، الإمارات العربية المتحدة." />
    <Section><div className="grid gap-5 md:grid-cols-3">
      <div className={`${card} border-bronze`}><h3 className="font-bold">تصريح هيئة المعرفة والتنمية البشرية (KHDA)</h3><p className="my-3 text-4xl font-bold text-bronze">{D.KHDA}</p><p>تأكد من التصريح عبر القنوات الرسمية للهيئة.</p></div>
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
        <button key={a.id} onClick={() => setOpen(a)} className={`${card} text-start hover:border-bronze`}><span className="text-xs text-bronze">{a.cat}</span><h3 className="font-bold">{a.t}</h3><p>{a.d}</p></button>))}</div></Section>
    <Modal open={!!open} onClose={() => setOpen(null)} title={open?.t ?? ''}><p className="mb-2 text-sm text-bronze">{open?.cat}</p><p>{open?.body}</p></Modal></>)
}

export function Resources() {
  const [policy, setPolicy] = useState(false)
  return (<><PageHead title="المصادر والسياسات" />
    <Section><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{D.resources.map((r) => {
      const inner = <><h3 className="font-bold">{r}</h3><p>{D.resourceDesc[r]}</p></>
      return r === 'السياسات المؤسسية' ? <button key={r} onClick={() => setPolicy(true)} className={`${card} text-start hover:border-bronze`}>{inner}</button>
        : <Link key={r} to="/contact" className={`${card} hover:border-bronze`}>{inner}</Link>})}</div>
      <div className="mt-10"><SocialIcons size={26} className="gap-x-6 text-ink" labelClass="text-base font-semibold" /></div></Section>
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

export function Identity() {
  const tag = 'text-start text-2xl font-bold leading-[1.7] text-[#8A6A1F]'
  const sub = 'text-2xl font-bold'
  return (<><PageHead title="رؤيتنا ورسالتنا وقيمنا" />
    <Section tight><div id="vision" className="mx-auto max-w-4xl scroll-mt-28 space-y-5">
      <h2 className="text-3xl font-bold">رؤية المعهد</h2>
        <p className={tag}>المعرفة تصنع المستقبل، والاستراتيجية تقود التغيير.</p>
        <p className={body14}>مؤسسة تعليمية وتدريبية رائدة في تطوير المعرفة والقدرات المهنية والاستراتيجية، وهو منصة متقدمة لإعداد الكفاءات القيادية والمتخصصة القادرة على استيعاب التحولات العالمية، واستشراف المستقبل، وصناعة القرارات المؤثرة ، من خلال تقديم برامج تعليمية وتدريبية بمعايير مهنية وأكاديمية رفيعة ، تسهم في تعزيز التنافسية المؤسسية والتنمية المستدامة على المستويين المؤسسي والمهني.</p>
      <div className="mx-auto w-full max-w-xl"><FramedImg src="/assets/vision.png" alt="رؤية المعهد" ratio="aspect-[971/899]" /></div></div></Section>
    <Section alt tight><div id="message" className="mx-auto max-w-4xl scroll-mt-28 space-y-5">
      <h2 className="text-3xl font-bold">الرسالة</h2>
      <p className={tag}>تمكين العقول ، وتطوير القدرات ، وصناعة المستقبل .</p>
      <p className={body14}>تقديم خدمات تعليمية وتدريبية واستشارية متخصصة، ترتكز على المعرفة العلمية والتطبيقات المهنية وأفضل الممارسات الدولية، من خلال تطوير برامج نوعية تسهم في بناء القدرات البشرية، وتأهيل الكفاءات المهنية والقيادية، وتعزيز مهارات التفكير الاستراتيجي والتحليل وصناعة القرار.</p>
      <p className={body14}>ونسعى إلى ربط المعرفة بالتطبيق العملي، ومواكبة التحولات الاقتصادية والإدارية والتكنولوجية والقانونية، وتوفير بيئة تعليمية محفزة على الابتكار والتطوير المستمر، بما يدعم التميز المؤسسي والتنافسية والتنمية المستدامة.</p>
      <h3 className={sub}>ركائز رسالة المعهد</h3>
      <FramedImg src="/assets/message.png" alt="ركائز رسالة المعهد" ratio="aspect-[1376/768]" /></div></Section>
    <Section tight><div id="values" className="mx-auto max-w-4xl scroll-mt-28 space-y-5">
      <h2 className="text-3xl font-bold">القيم</h2>
      <h3 className={sub}>القيم المؤسسية</h3>
      <p className={body14}>تستند هوية المعهد وممارساته المؤسسية إلى منظومة من القيم والمبادئ التي توجه أداءه التعليمي والتدريبي والاستشاري، وترسخ التزامه بالتميز والجودة والنزاهة والابتكار، وتسهم في بناء بيئة معرفية ومهنية قادرة على مواكبة المتغيرات وصناعة الفرص المستقبلية.</p>
      <h3 className={sub}>القيم الأساسية للمعهد</h3>
      <FramedImg src="/assets/v.png" alt="القيم الأساسية للمعهد" ratio="aspect-[1376/768]" /></div></Section></>)
}