import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTACT, KHDA, tracks } from '../data/instituteData'
import { PageHead, Section } from '../components/ui'

const KEY = 'fs-draft'
const f0 = { name: '', email: '', program: '', msg: '' }
const inp = 'w-full rounded-md border border-line bg-paper px-3 py-2.5'

export default function ContactPage() {
  const [sp] = useSearchParams()
  const prog = sp.get('program') ?? ''
  const [f, setF] = useState({ ...f0, program: prog })
  const [err, setErr] = useState<Record<string, string>>({})
  const [toast, setToast] = useState('')
  const [sending, setSending] = useState(false)
  useEffect(() => { if (prog) setF((p: typeof f0) => ({ ...p, program: prog })) }, [prog])
  useEffect(() => { try { localStorage.removeItem(KEY) } catch { /* ignore */ } }, []) // يمسح أي مسودة قديمة محفوظة
  const opts = [...tracks.map((t) => t.title), 'شراكة استراتيجية', 'استفسار عام']
  if (f.program && !opts.includes(f.program)) opts.push(f.program)
  const text = `الاسم: ${f.name}\nالبريد الإلكتروني: ${f.email}\nالمجال: ${f.program || 'غير محدد'}\nالرسالة: ${f.msg}`
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 4500) }
  const ok = () => {
    const e: Record<string, string> = {}
    if (f.name.trim().length < 3) e.name = 'يرجى إدخال الاسم الكامل (٣ أحرف على الأقل).'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'يرجى إدخال بريد إلكتروني صحيح.'
    if (f.msg.trim().length < 10) e.msg = 'يرجى كتابة رسالة لا تقل عن ١٠ أحرف.'
    setErr(e); return !Object.keys(e).length
  }
  const act = (k: 'mail' | 'copy') => {
    if (!ok()) return
    if (k === 'mail') window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('استفسار: ' + f.program)}&body=${encodeURIComponent(text)}`
    if (k === 'copy') navigator.clipboard.writeText(text).then(() => flash('تم نسخ نص الاستفسار.'), () => flash('تعذّر النسخ، انسخ النص يدوياً.'))
  }
  const send = async () => {
    if (!ok()) return
    if (!CONTACT.formKey) { act('mail'); return }
    setSending(true)
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: CONTACT.formKey, subject: `استفسار جديد: ${f.program || 'عام'}`, from_name: f.name, name: f.name, email: f.email, program: f.program || 'غير محدد', message: f.msg }),
      })
      const d = await r.json()
      if (!d.success) throw new Error('failed')
      flash('تم إرسال استفسارك بنجاح، سنتواصل معك قريباً.'); setF(f0)
    } catch { flash('تعذّر الإرسال. حاول مرة أخرى أو استخدم البريد الإلكتروني.') }
    setSending(false)
  }
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value })
  const E = ({ k }: { k: string }) => err[k] ? <p role="alert" className="mt-1 text-sm text-red-700">{err[k]}</p> : null
  const L = ({ children }: { children: string }) => <label className="mb-1 block font-semibold text-ink">{children}</label>
  return (<><PageHead title="تواصل معنا" sub="أرسل استفسارك دون الحاجة لخادم: عبر البريد الإلكتروني أو الاتصال بنا هاتفياً." />
    <Section><div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
      <div className="space-y-2"><h2 className="text-xl font-bold">معهد الإستراتيجيات الإقليمية للخدمات التعليمية ذ.م.م</h2><p>دبي، الإمارات العربية المتحدة</p><p>تصريح KHDA: {KHDA}</p><p>الهاتف الأرضي: <a href={`tel:${CONTACT.tel}`} dir="ltr" className="font-semibold text-ink hover:text-bronze">{CONTACT.phone}</a></p></div>
      <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-4 rounded-lg border border-line bg-paper p-6 shadow-soft">
        <div><L>الاسم الكامل</L><input className={inp} value={f.name} onChange={set('name')} placeholder="اكتب اسمك الكامل" /><E k="name" /></div>
        <div><L>البريد الإلكتروني</L><input type="email" dir="ltr" className={`${inp} text-end`} value={f.email} onChange={set('email')} placeholder="name@example.com" /><E k="email" /></div>
        <div><L>المجال التدريبي المهتم به</L><select className={inp} value={f.program} onChange={set('program')}><option value="">اختر المجال</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></div>
        <div><L>الرسالة</L><textarea rows={4} className={inp} value={f.msg} onChange={set('msg')} placeholder="اكتب استفسارك هنا" /><E k="msg" /></div>
        <div className="flex flex-wrap gap-2 text-sm font-semibold">
          <button onClick={send} disabled={sending} className="rounded-md bg-bronze px-5 py-2.5 text-slate hover:bg-bronzeHi disabled:opacity-60">{sending ? 'جارٍ الإرسال…' : 'إرسال الاستفسار'}</button>
          <button onClick={() => act('mail')} className="rounded-md bg-slate px-4 py-2.5 text-white">فتح البريد الإلكتروني</button>
          <button onClick={() => act('copy')} className="rounded-md border border-line px-4 py-2.5 text-ink hover:border-bronze">نسخ نص الاستفسار</button></div></form></div></Section>
    <AnimatePresence>{toast && <motion.div role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-6 start-6 z-[80] rounded-md bg-slate px-5 py-3 text-white shadow-soft">{toast}</motion.div>}</AnimatePresence></>)
}