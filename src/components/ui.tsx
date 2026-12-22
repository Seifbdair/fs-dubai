import { ReactNode, useEffect, useId, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { social } from '../data/instituteData'
import Globe from './Globe'

export const wrap = 'mx-auto w-full max-w-[1240px] px-5'
export const lead = 'text-[1.15rem] leading-[2.05]'

export function Btn({ to, onClick, children, ghost }: { to?: string; onClick?: () => void; children: ReactNode; ghost?: boolean }) {
  const c = `btn ${ghost ? 'btn-ghost' : 'btn-gold'}`
  return to ? <Link to={to} className={c}>{children}</Link> : <button type="button" onClick={onClick} className={c}>{children}</button>
}

export const Section = ({ children, dark, id }: { children: ReactNode; dark?: boolean; id?: string }) => (
  <section id={id} className={`scroll-mt-24 ${dark ? 'dark-band' : 'ice-band'}`}><div className={`${wrap} py-16 md:py-24`}>{children}</div></section>
)
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-8 max-w-3xl text-3xl md:text-[2.75rem]">{children}</h2>

// رأس الصفحات الداخلية: عنوان كبير والكرة الأرضية تشرق من الطرف
export const PageHead = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="sky dark-band relative overflow-hidden">
    <div aria-hidden="true" className="absolute -bottom-[42%] -left-[34%] aspect-square w-[95%] opacity-70 md:-bottom-[75%] md:-left-[6%] md:w-[620px] md:opacity-100">
      <div className="halo absolute inset-0" /><Globe className="relative w-full" />
    </div>
    <div className={`${wrap} relative pb-20 pt-40 md:pb-28 md:pt-52`}>
      <h1 className="metal max-w-3xl pb-2 text-[2.6rem] leading-[1.3] md:text-[4.2rem]">{title}</h1>
      {sub && <p className="mt-4 max-w-xl text-lg text-[#D5DEF5] md:text-xl">{sub}</p>}
    </div>
  </div>
)

export function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  return bad ? <div role="img" aria-label={alt} className={className} style={{ background: 'linear-gradient(135deg,#1B2A57,#0C1738)', minHeight: 200 }} />
    : <img src={src} alt={alt} className={className} onError={() => setBad(true)} loading="lazy" />
}

// تبويبات بكبسولة ذهبية تنزلق إلى الخيار المحدد
export function Tabs<T extends string>({ items, value, onChange, label }: { items: { id: T; t: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  const uid = useId()
  return (
    <div role="group" aria-label={label} className="mb-10 inline-flex max-w-full flex-wrap gap-1 rounded-[1.8rem] bg-white p-1.5 shadow-[0_10px_40px_-18px_rgba(10,18,48,.35)]">
      {items.map((x) => (
        <button key={x.id} type="button" aria-pressed={value === x.id} onClick={() => onChange(x.id)} className={`relative rounded-full px-5 py-2 font-bold transition-colors ${value === x.id ? 'text-goldHi' : 'text-body hover:text-ink'}`}>
          {value === x.id && <motion.span layoutId={uid} transition={{ type: 'spring', stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-full bg-navy" />}
          <span className="relative">{x.t}</span>
        </button>))}
    </div>
  )
}

// صفوف «عنوان ← شرح» تضيء عند المرور
export const Rows = ({ items }: { items: string[][] }) => (
  <dl className="border-t border-line">{items.map(([t, d]) => (
    <div key={t} className="group grid gap-1 border-b border-line py-6 transition-[padding,background-color] duration-300 hover:bg-white hover:ps-5 md:grid-cols-[1fr_1.5fr] md:gap-10 md:py-7">
      <dt className="text-xl font-bold text-ink md:text-2xl">{t}</dt><dd className="text-[1.1rem]">{d}</dd>
    </div>))}</dl>
)

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>{open && (
      <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-night/75 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} initial={{ scale: .94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .96, opacity: 0 }}
          className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white p-8 text-body">
          <div className="mb-4 flex items-start justify-between gap-4"><h3 className="text-2xl">{title}</h3>
            <button type="button" autoFocus onClick={onClose} aria-label="إغلاق" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ice text-ink transition hover:bg-gold"><X size={20} /></button></div>{children}
        </motion.div></motion.div>)}</AnimatePresence>
  )
}

const TIKTOK = 'M16.6 3c.3 2.1 1.5 3.5 3.4 3.7v3.2a8.8 8.8 0 0 1-3.4-.9v6.5a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.3a2.7 2.7 0 1 0 1.5 2.4V3h3.1Z'
const FB_F = 'M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.7v3.1h2.7v8h3.1Z'
const BIRD = 'M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.1 4.1 0 0 0-7 3.7 11.7 11.7 0 0 1-8.5-4.3 4.1 4.1 0 0 0 1.3 5.5 4.1 4.1 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.5a11.7 11.7 0 0 0 17.9-9.9v-.5A8.3 8.3 0 0 0 22 5.9Z'

const kind = (href: string) => /tiktok/.test(href) ? 'tiktok' : /instagram/.test(href) ? 'instagram' : /facebook|fb\./.test(href) ? 'facebook' : 'x'

const brandNames: Record<string, string> = { tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook', x: 'X' }

// شعارات المنصات بألوانها الأصلية (dark: خلفية داكنة، فيصبح حرف تيك توك الأساسي أبيض)
function Logo({ kind: k, size, dark }: { kind: string; size: number; dark: boolean }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {k === 'tiktok' && <><path d={TIKTOK} fill="#25F4EE" transform="translate(-0.8 0.6)" /><path d={TIKTOK} fill="#FE2C55" transform="translate(0.8 -0.6)" /><path d={TIKTOK} fill={dark ? '#FFFFFF' : '#000000'} /></>}
      {k === 'instagram' && <>
        <defs><linearGradient id={`ig${uid}`} gradientUnits="userSpaceOnUse" x1="2" y1="22" x2="22" y2="2"><stop offset="0" stopColor="#FEDA77" /><stop offset=".25" stopColor="#F58529" /><stop offset=".5" stopColor="#DD2A7B" /><stop offset=".75" stopColor="#8134AF" /><stop offset="1" stopColor="#515BD4" /></linearGradient></defs>
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.4" fill="none" stroke={`url(#ig${uid})`} strokeWidth="2" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke={`url(#ig${uid})`} strokeWidth="2" />
        <circle cx="17.4" cy="6.6" r="1.2" fill={`url(#ig${uid})`} /></>}
      {k === 'facebook' && <path d={FB_F} fill="#1877F2" />}
      {k === 'x' && <path d={BIRD} fill="#1DA1F2" />}
    </svg>
  )
}

export function SocialIcons({ size = 18, className = '', labelClass = 'text-xs', dark = false }: { size?: number; className?: string; labelClass?: string; dark?: boolean }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      {social.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={brandNames[kind(s.href)]} title={brandNames[kind(s.href)]} className="flex items-center gap-2 transition-colors hover:text-gold">
          <span className={labelClass} dir="ltr">{brandNames[kind(s.href)]}</span>
          <Logo kind={kind(s.href)} size={size} dark={dark} />
        </a>
      ))}
    </span>
  )
}

export const Photo = ({ src, alt, className = '' }: { src: string; alt: string; className?: string }) => (
  <Img src={src} alt={alt} className={`h-auto w-full rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(10,18,48,.6)] ${className}`} />
)

// زر «عودة»: يرجع إلى الصفحة (والمكان) التي دخلت منها، وإن فُتح الرابط مباشرة يذهب للرئيسية
export function BackButton() {
  const nav = useNavigate()
  const { key } = useLocation()
  return <Btn ghost onClick={() => (key !== 'default' ? nav(-1) : nav('/'))}><ArrowRight size={18} />عودة</Btn>
}
