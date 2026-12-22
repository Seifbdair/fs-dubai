import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import * as D from '../data/instituteData'
import TrainingCarousel from '../components/Training Carousel'
import { Btn, H2, Img, Modal, PageHead, Photo, Rows, Section, SocialIcons, Tabs, lead } from '../components/ui'

const aboutAreas = [
  ['الإستراتيجيات والعلاقات الدولية', 'فهم التحولات الجيوسياسية والاقتصادية وتطوير الرؤى الاستراتيجية.'],
  ['الدراسات المستقبلية والاستشراف الاستراتيجي', 'تحليل الاتجاهات واستشراف الفرص والتحديات المستقبلية.'],
  ['إدارة الأعمال والقيادة', 'تطوير المهارات القيادية والإدارية وتعزيز الأداء المؤسسي.'],
  ['المالية والمحاسبة', 'الإدارة المالية والتحليل المالي والمعايير المحاسبية الدولية.'],
  ['الحوكمة والامتثال', 'التشريعات والرقابة المؤسسية وإدارة المخاطر ومكافحة غسل الأموال.'],
  ['التكنولوجيا والذكاء الاصطناعي', 'توظيف التقنيات الحديثة والذكاء الاصطناعي في تطوير الأعمال والمؤسسات.'],
  ['التدريب والتطوير المهني', 'إعداد الكفاءات البشرية ورفع مستوى الأداء والتميز المهني.'],
]

const split = 'grid items-center gap-12 lg:grid-cols-2 lg:gap-20'
const h2 = 'mb-6 text-3xl md:text-[2.5rem]'

export function About() {
  return (<><PageHead title="من نحن" sub="معهد خدمات الدعم التعليمي والتدريب المهني في دبي." />
    <Section id="overview"><div className={split}>
      <div className="space-y-5"><h2 className={h2}>نبذة مهنية</h2><p className={lead}>يُعد معهد الاستراتيجيات الإقليمية للخدمات التعليمية مؤسسة متخصصة في تقديم الخدمات التعليمية والتدريبية والتطوير المهني، ويهدف إلى تطوير القدرات المهنية وتعزيز الكفاءات القيادية من خلال منظومة متكاملة من البرامج المتخصصة التي تجمع بين المعرفة الأكاديمية والتطبيقات العملية وفهم التحولات الاقتصادية والتكنولوجية والتنظيمية.</p><p className={lead}>ينطلق المعهد من رؤية تستشرف مستقبل التعليم والتدريب في ظل المتغيرات العالمية، ومواكبة التحولات الاقتصادية والتكنولوجية والتنظيمية التي تشكل ملامح المستقبل. كما يركز على تقديم برامج تعليمية وتدريبية تستجيب لمتطلبات بيئات الأعمال الحديثة، وتدعم الأفراد والمؤسسات في بناء قدراتهم على التحليل والتخطيط وصناعة القرار.</p></div>
      <Photo src="/assets/Picture12.png" alt="فريق المعهد في اجتماع عمل" /></div></Section>
    <Section dark><div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
      <div><h2 className={h2}>المؤهلات الأكاديمية والخبرات المهنية</h2><p className={lead}>ينطلق المعهد من رؤية مؤسسه، المستندة إلى خلفية أكاديمية ومهنية راسخة، اكتسبها من خلال التعليم العالي في عدد من المؤسسات الجامعية المرموقة في دولة الإمارات العربية المتحدة، وفي مقدمتها الجامعة البريطانية في دبي، بما تتميز به من مكانة أكاديمية وتوجه علمي ومخرجات تعليمية متخصصة.</p></div>
      <div><h2 className={h2}>فريق إداري وهيئة تدريبية متميزة</h2><p className={lead}>ويستند المعهد في توجهه المؤسسي إلى الخبرات العلمية والمهنية لكفاءات وخريجين من مستويات تأهيل أكاديمي ومهني متقدمة، ممن يحملون مؤهلات علمية معتمدة في دولة الإمارات العربية المتحدة، إلى جانب فريق إداري وهيئة تدريبية تضم متخصصين مؤهلين وحاصلين على مجموعة من الشهادات المهنية والاعتمادات الدولية، من أبرزها:</p></div></div>
      <ul dir="ltr" aria-label="الشهادات المهنية" className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-3 border-t border-white/15 pt-12 md:justify-between">{['PMP', 'IFRS', 'CISA', 'CIB', 'MBA', 'AML, ICAS', 'TOT'].map((c) => <li key={c} className="font-serif text-3xl font-bold text-goldHi md:text-[2.6rem]">{c}</li>)}</ul></Section>
    <Section><div className={split}>
      <Photo src="/assets/Picture22.png" alt="لقاء مهني في بيئة عمل حديثة" />
      <div className="space-y-5"><h2 className={h2}>الاشتراكات الدولية والعضويات المهنية</h2><p className={lead}>كما يستفيد المعهد من شبكة واسعة من الخبرات والعضويات المهنية المرتبطة بمنظمات وهيئات تخصصية مرموقة في الولايات المتحدة الأمريكية وأوروبا وأستراليا والشرق الأوسط ودول مجلس التعاون الخليجي، الأمر الذي يعزز ارتباط برامجه التدريبية بالممارسات المهنية المعاصرة والمعايير والتوجهات الدولية.</p><p className={lead}>ويعكس هذا التنوع الأكاديمي والمهني التزام المعهد بتوفير بيئة تعليمية وتدريبية تستند إلى المعرفة المتخصصة، والخبرة التطبيقية، والكفاءة المهنية، بما يدعم جودة مخرجاته ويعزز ثقة المستفيدين من خدماته.</p></div></div></Section>
    <section className="bg-white"><div className="mx-auto max-w-[1240px] px-5 py-16 md:py-24"><H2>المجالات المهنية والتخصصية</H2>
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{aboutAreas.map(([t, d], i) => (
        <li key={t}><Img src={`/assets/Picture${i + 1}.png`} alt={t} className="mx-auto h-64 w-full object-contain" /><p className="mt-4 text-center">{d}</p></li>))}</ul></div></section>
    <Section dark><div className={split}>
      <div className="space-y-5"><p className={lead}>ويتبنى المعهد نهجاً تعليمياً قائماً على ربط المعرفة بالممارسة، والاستفادة من الخبرات المهنية وأفضل الممارسات، وتطوير محتوى تدريبي يواكب المستجدات العالمية ويعزز القدرة على التعامل مع التحديات واستثمار الفرص.</p><p className={lead}>ومن خلال شراكاته المهنية والتعليمية وتوجهه نحو الابتكار وتبادل المعرفة، يسعى المعهد إلى الإسهام في إعداد كوادر مؤهلة وقيادات قادرة على استيعاب المتغيرات، واستشراف المستقبل، وتحقيق التميز المهني والمؤسسي.</p></div>
      <Photo src="/assets/Picture10.png" alt="اجتماع استراتيجي حول الخرائط والشراكات" /></div></Section></>)
}

export function Qualifications() {
  const [sp] = useSearchParams()
  return (<><PageHead title="المؤهلات والبرامج التدريبية" sub="عشر فئات تدريبية متخصصة: تنقّل بين البطاقات واطّلع على مجالات كل فئة." />
    <TrainingCarousel heading={false} focus={sp.get('track')} inquire /></>)
}

export function Healthcare() {
  return (<><PageHead title="التدريب الصحي" sub="التفكير الاستراتيجي لمشهد رعاية صحية متغير" />
    <Section><H2>ثمانية تخصصات</H2><ul className="grid gap-x-16 border-t border-line md:grid-cols-2">{D.healthcare.map((h) => (
      <li key={h} className="flex items-center gap-4 border-b border-line py-6 text-xl font-bold text-ink md:text-2xl"><span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-gold ring-4 ring-gold/25" />{h}</li>))}</ul></Section>
    <Section dark><H2>منهج FS الاستراتيجي للرعاية الصحية</H2>
      <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4 md:before:absolute md:before:inset-x-[10%] md:before:top-10 md:before:h-px md:before:bg-gradient-to-l md:before:from-gold md:before:to-gold/30">{D.approach.map((a, i) => (
        <li key={a} className="relative flex items-center gap-5 md:flex-col md:text-center"><span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border border-gold bg-navy text-3xl font-bold leading-none text-goldHi shadow-[0_0_40px_-8px_rgba(227,179,74,.6)]">{i + 1}</span><b className="text-xl leading-snug text-white">{a}</b></li>))}</ol>
      <p className={`mt-12 ${lead}`}>دورة متصلة: تعود المرحلة الخامسة لتغذي المرحلة الأولى.</p><div className="mt-6"><Btn to={`/contact?program=${encodeURIComponent('الإستراتيجيات الإقليمية للرعاية الصحية')}`}>استفسر عن التدريب الصحي</Btn></div></Section></>)
}

export function Accreditation() {
  return (<><PageHead title="الاعتماد والجودة" sub="ترخيص رسمي في دبي، الإمارات العربية المتحدة." />
    <Section><div className="mb-16 grid items-end gap-6 md:grid-cols-[auto_1fr] md:gap-14">
      <b className="text-[5.5rem] leading-none tracking-tight text-ink md:text-[11rem]">{D.KHDA}</b>
      <div className="pb-3"><h2 className="text-2xl md:text-3xl">تصريح هيئة المعرفة والتنمية البشرية (KHDA)</h2><p className="mt-2">تأكد من التصريح عبر القنوات الرسمية للهيئة.</p></div></div>
      <Rows items={[['معايير الجودة الأكاديمية', 'مراجعة دورية للبرامج ومخرجات التعلم بما يدعم برامج موثوقة ومعترفاً بها.'], ['الحوكمة المؤسسية', 'سياسات واضحة للامتثال والنزاهة والشكاوى وخصوصية البيانات.']]} /></Section></>)
}

export function Partners() {
  return (<><PageHead title="الشركاء الاستراتيجيون" sub="شراكات تعاونية لتعزيز التعلم والابتكار وتطوير القطاعات." />
    <Section><Rows items={D.partnerModels.map((p) => [p.t, p.d])} />
      <div className="mt-12"><Btn to={`/contact?program=${encodeURIComponent('شراكة استراتيجية')}`}>اقترح شراكة</Btn></div></Section></>)
}

export function HumanCapital() {
  const { hash } = useLocation()
  const [tab, setTab] = useState(hash.slice(1) || 'founder')
  useEffect(() => { if (hash) setTab(hash.slice(1)) }, [hash])
  const cur = D.hcPeople.find((p) => p.id === tab) ?? D.hcPeople[0]
  return (<><PageHead title="رأس المال البشري" />
    <Section><Tabs label="أقسام رأس المال البشري" items={D.hcPeople} value={cur.id} onChange={setTab} />
      <h2 className="text-4xl md:text-6xl">{cur.t}</h2><p className="mt-6 max-w-3xl text-[1.4rem] leading-[1.95] md:text-[1.7rem]">{cur.d}</p></Section></>)
}

export function Media() {
  const [cat, setCat] = useState('الكل')
  const [open, setOpen] = useState<typeof D.articles[0] | null>(null)
  return (<><PageHead title="المركز الإعلامي" />
    <Section><Tabs label="تصنيف الأخبار" items={['الكل', ...D.media].map((c) => ({ id: c, t: c }))} value={cat} onChange={setCat} />
      <div className="border-t border-line">{D.articles.filter((a) => cat === 'الكل' || a.cat === cat).map((a) => (
        <button key={a.id} type="button" onClick={() => setOpen(a)} className="group grid w-full items-center gap-2 border-b border-line py-8 text-start transition-[padding,background-color] duration-300 hover:bg-white hover:px-5 md:grid-cols-[220px_1fr_auto] md:gap-8">
          <span className="font-bold text-goldInk">{a.cat}</span><span><h3 className="text-2xl">{a.t}</h3><span className="mt-1 block">{a.d}</span></span>
          <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-goldHi transition group-hover:bg-gold group-hover:text-ink"><ArrowUpLeft /></span></button>))}</div></Section>
    <Modal open={!!open} onClose={() => setOpen(null)} title={open?.t ?? ''}><p className="mb-2 font-bold text-goldInk">{open?.cat}</p><p>{open?.body}</p></Modal></>)
}

export function Resources() {
  const [policy, setPolicy] = useState(false)
  const row = 'group flex w-full items-center justify-between gap-6 border-b border-line py-6 text-start transition-[padding,background-color] duration-300 hover:bg-white hover:px-5'
  return (<><PageHead title="المصادر والسياسات" />
    <Section><div className="border-t border-line">{D.resources.map((r) => {
      const inner = <><span><h3 className="text-xl md:text-2xl">{r}</h3><span>{D.resourceDesc[r]}</span></span><ArrowUpLeft className="shrink-0 text-goldInk transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" /></>
      return r === 'السياسات المؤسسية' ? <button key={r} type="button" onClick={() => setPolicy(true)} className={row}>{inner}</button>
        : <Link key={r} to="/contact" className={row}>{inner}</Link>})}</div>
      <div className="mt-12"><SocialIcons size={28} className="!gap-x-8 text-ink" labelClass="text-lg font-bold" /></div></Section>
    <Modal open={policy} onClose={() => setPolicy(false)} title="السياسات المؤسسية"><ul className="list-inside list-disc space-y-2">{D.policies.map((p) => <li key={p}>{p}</li>)}</ul></Modal></>)
}

export function RegionalStrategies() {
  return (<><PageHead title="مفهوم الإستراتيجيات الإقليمية" />
    <Section><div className={split}><div className="space-y-5"><p className="text-[1.3rem] font-bold leading-[2] text-ink">{D.regional.full}</p><p className={lead}>{D.regional.second}</p></div>
      <Photo src="/assets/4.png" alt="غرفة عمليات ومتابعة دولية" /></div></Section>
    <Section><H2>الأبعاد الرئيسية للإستراتيجيات الإقليمية</H2><Rows items={D.regional.dims} /></Section></>)
}

export function Identity() {
  const tag = 'text-2xl font-bold leading-[1.7] md:text-3xl'
  return (<><PageHead title="رؤيتنا ورسالتنا وقيمنا" />
    <Section id="vision"><div className={split}>
      <div className="space-y-6"><h2 className="text-4xl md:text-5xl">رؤية المعهد</h2><p className={`${tag} text-goldInk`}>المعرفة تصنع المستقبل، والاستراتيجية تقود التغيير.</p><p className={lead}>مؤسسة تعليمية وتدريبية رائدة في تطوير المعرفة والقدرات المهنية والاستراتيجية، وهو منصة متقدمة لإعداد الكفاءات القيادية والمتخصصة القادرة على استيعاب التحولات العالمية، واستشراف المستقبل، وصناعة القرارات المؤثرة، من خلال تقديم برامج تعليمية وتدريبية بمعايير مهنية وأكاديمية رفيعة، تسهم في تعزيز التنافسية المؤسسية والتنمية المستدامة على المستويين المؤسسي والمهني.</p></div>
      <Photo src="/assets/vision.png" alt="رؤية المعهد" /></div></Section>
    <Section dark id="message"><div className="mb-12 space-y-6"><h2 className="text-4xl md:text-5xl">الرسالة</h2><p className={`${tag} text-gold`}>تمكين العقول، وتطوير القدرات، وصناعة المستقبل.</p>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16"><p className={lead}>تقديم خدمات تعليمية وتدريبية واستشارية متخصصة، ترتكز على المعرفة العلمية والتطبيقات المهنية وأفضل الممارسات الدولية، من خلال تطوير برامج نوعية تسهم في بناء القدرات البشرية، وتأهيل الكفاءات المهنية والقيادية، وتعزيز مهارات التفكير الاستراتيجي والتحليل وصناعة القرار.</p><p className={lead}>ونسعى إلى ربط المعرفة بالتطبيق العملي، ومواكبة التحولات الاقتصادية والإدارية والتكنولوجية والقانونية، وتوفير بيئة تعليمية محفزة على الابتكار والتطوير المستمر، بما يدعم التميز المؤسسي والتنافسية والتنمية المستدامة.</p></div></div>
      <Photo src="/assets/message.png" alt="ركائز رسالة المعهد: التميز الأكاديمي والمهني، تنمية رأس المال البشري، التفكير الاستراتيجي، الابتكار والتحول الرقمي، التطبيق العملي، التميز المؤسسي" /></Section>
    <Section id="values"><div className="mb-12 grid gap-6 lg:grid-cols-[1fr_2fr]"><h2 className="text-4xl md:text-5xl">القيم المؤسسية</h2><p className={lead}>تستند هوية المعهد وممارساته المؤسسية إلى منظومة من القيم والمبادئ التي توجه أداءه التعليمي والتدريبي والاستشاري، وترسخ التزامه بالتميز والجودة والنزاهة والابتكار، وتسهم في بناء بيئة معرفية ومهنية قادرة على مواكبة المتغيرات وصناعة الفرص المستقبلية.</p></div>
      <Photo src="/assets/v.png" alt="القيم الأساسية للمعهد" /></Section></>)
}
