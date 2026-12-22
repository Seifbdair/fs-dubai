import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CONTACT, KHDA, tracks } from '../data/instituteData'
import { PageHead, Section } from '../components/ui'

const KEY = 'fs-draft'
const f0 = { name: '', email: '', program: '', msg: '' }
const L = ({ t, children }: { t: string; children: ReactNode }) => <label className="block"><span className="mb-1.5 block font-bold text-ink">{t}</span>{children}</label>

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
  const E = (k: string) => err[k] ? <span role="alert" className="mt-1 block text-sm text-red-700">{err[k]}</span> : null
  return (<><PageHead title="تواصل معنا" sub="أرسل استفسارك عبر النموذج أو اتصل بنا هاتفياً." />
    <Section><div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-5"><h2 className="text-3xl">معهد الإستراتيجيات الإقليمية للخدمات التعليمية ذ.م.م</h2>
        <a href={`tel:${CONTACT.tel}`} dir="ltr" className="block text-end text-[2.1rem] font-bold leading-tight text-ink transition-colors hover:text-goldInk md:text-[2.8rem]">{CONTACT.phone}</a>
        <p>دبي، الإمارات العربية المتحدة</p><p>تصريح هيئة المعرفة والتنمية البشرية (KHDA): <b className="text-ink">{KHDA}</b></p></div>
      <form onSubmit={(e) => { e.preventDefault(); send() }} noValidate className="space-y-5 rounded-[2.2rem] bg-white p-7 shadow-[0_50px_100px_-50px_rgba(10,18,48,.5)] md:p-10">
        <L t="الاسم الكامل"><input className="field" autoComplete="name" value={f.name} onChange={set('name')} placeholder="اكتب اسمك الكامل" />{E('name')}</L>
        <L t="البريد الإلكتروني"><input type="email" dir="ltr" autoComplete="email" className="field text-end" value={f.email} onChange={set('email')} placeholder="name@example.com" />{E('email')}</L>
        <L t="المجال التدريبي المهتم به"><select className="field" value={f.program} onChange={set('program')}><option value="">اختر المجال</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></L>
        <L t="الرسالة"><textarea rows={5} className="field" value={f.msg} onChange={set('msg')} placeholder="اكتب استفسارك هنا" />{E('msg')}</L>
        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" disabled={sending} className="btn btn-gold disabled:opacity-60">{sending ? 'جارٍ الإرسال…' : 'إرسال الاستفسار'}</button>
          <button type="button" onClick={() => act('copy')} className="btn btn-ghost text-ink">نسخ نص الاستفسار</button></div></form></div></Section>
    <AnimatePresence>{toast && <motion.div role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-6 start-6 z-[80] rounded-full bg-navy px-6 py-3 text-white shadow-2xl ring-1 ring-gold/50">{toast}</motion.div>}</AnimatePresence></>)
}
