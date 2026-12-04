import { ReactNode, useEffect, useId, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { social } from '../data/instituteData'

export const wrap = 'mx-auto max-w-6xl px-5'
// حجم نص الفقرات: ما يعادل 14pt في Word (≈ 18.67px)
export const body14 = 'text-[1.167rem] leading-[2]'
export const card = 'rounded-lg border border-line bg-paper p-6 shadow-soft'

export function Btn({ to, onClick, children, ghost }: { to?: string; onClick?: () => void; children: ReactNode; ghost?: boolean }) {
  const c = `inline-block rounded-md px-6 py-3 font-semibold transition-colors ${ghost ? 'border border-line bg-paper text-ink hover:border-bronze' : 'bg-bronze text-slate hover:bg-bronzeHi'}`
  return to ? <Link to={to} className={c}>{children}</Link> : <button onClick={onClick} className={c}>{children}</button>
}

export const Section = ({ children, alt, tight }: { children: ReactNode; alt?: boolean; tight?: boolean }) => (
  <section className={alt ? 'bg-sand' : ''}><div className={`${wrap} ${tight ? 'py-8 md:py-12' : 'py-16 md:py-24'}`}>{children}</div></section>
)
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-8 text-3xl font-bold">{children}</h2>

export const PageHead = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="border-b border-line bg-sand"><div className={`${wrap} py-10`}>
    <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>{sub && <p className="mt-3 max-w-2xl text-lg">{sub}</p>}</div></div>
)

export function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  return bad ? <div role="img" aria-label={alt} className={className} style={{ background: 'linear-gradient(135deg,#F2EFE9,#B58938 160%)', minHeight: 200 }} />
    : <img src={src} alt={alt} className={className} onError={() => setBad(true)} loading="lazy" />
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>{open && (
      <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-slate/50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
          className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-paper p-7 shadow-soft">
          <div className="mb-4 flex items-start justify-between gap-4"><h3 className="text-2xl font-bold">{title}</h3>
            <button onClick={onClose} aria-label="إغلاق"><X /></button></div>{children}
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
        <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={brandNames[kind(s.href)]} title={brandNames[kind(s.href)]} className="flex items-center gap-2 transition-colors hover:text-bronze">
          <span className={labelClass} dir="ltr">{brandNames[kind(s.href)]}</span>
          <Logo kind={kind(s.href)} size={size} dark={dark} />
        </a>
      ))}
    </span>
  )
}

// صورة بإطار ذهبي مزدوج (مثل الموقع الإنجليزي)
export function FramedImg({ src, alt, ratio = 'aspect-[16/9]' }: { src: string; alt: string; ratio?: string }) {
  return (
    <div className="relative rounded-[1.7rem_1.2rem_1.9rem_1.2rem] bg-gradient-to-br from-[#FFF0B8] via-[#D9A43A] to-[#A97120] p-2 shadow-soft">
      <div className="pointer-events-none absolute inset-1 z-10 rounded-[1.4rem_1rem_1.6rem_1rem] border border-[#FFF8DE]/90" />
      <Img src={src} alt={alt} className={`${ratio === 'auto' ? 'h-auto' : `${ratio} object-cover`} w-full rounded-[1.2rem_0.8rem_1.4rem_0.8rem]`} />
    </div>
  )
}

// زر «عودة»: يرجع إلى الصفحة (والمكان) التي دخلت منها، وإن فُتح الرابط مباشرة يذهب للرئيسية
export function BackButton() {
  const nav = useNavigate()
  const { key } = useLocation()
  return <Btn onClick={() => (key !== 'default' ? nav(-1) : nav('/'))}><ArrowRight size={18} className="me-2 inline" />عودة</Btn>
}