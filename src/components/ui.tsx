import { ReactNode, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { social } from '../data/instituteData'

export const wrap = 'mx-auto max-w-6xl px-5'
// حجم نص الفقرات: ما يعادل 14pt في Word (≈ 18.67px)
export const body14 = 'text-[1.167rem] leading-[2]'
export const card = 'rounded-lg border border-line bg-paper p-6 shadow-soft'

export function Btn({ to, onClick, children, ghost }: { to?: string; onClick?: () => void; children: ReactNode; ghost?: boolean }) {
  const c = `inline-block rounded-md px-6 py-3 font-semibold transition-colors ${ghost ? 'border border-line bg-paper text-ink hover:border-bronze' : 'bg-bronze text-slate hover:bg-bronzeHi'}`
  return to ? <Link to={to} className={c}>{children}</Link> : <button onClick={onClick} className={c}>{children}</button>
}

export const Section = ({ children, alt }: { children: ReactNode; alt?: boolean }) => (
  <section className={alt ? 'bg-sand' : ''}><div className={`${wrap} py-16 md:py-24`}>{children}</div></section>
)
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="mb-8 text-3xl font-bold">{children}</h2>

export const PageHead = ({ title, sub }: { title: string; sub?: string }) => (
  <div className="border-b border-line bg-sand"><div className={`${wrap} py-14`}>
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

const paths: Record<string, ReactNode> = {
  tiktok: <path d="M16.6 3c.3 2.1 1.5 3.5 3.4 3.7v3.2a8.8 8.8 0 0 1-3.4-.9v6.5a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.3a2.7 2.7 0 1 0 1.5 2.4V3h3.1Z" />,
  x: <path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.1 4.1 0 0 0-7 3.7 11.7 11.7 0 0 1-8.5-4.3 4.1 4.1 0 0 0 1.3 5.5 4.1 4.1 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.5a11.7 11.7 0 0 0 17.9-9.9v-.5A8.3 8.3 0 0 0 22 5.9Z" />,
  instagram: <><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.8" cy="6.6" r="1.1" /></>,
  facebook: <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.7v3.1h2.7v8h3.1Z" />,
}

const kind = (href: string) => /tiktok/.test(href) ? 'tiktok' : /instagram/.test(href) ? 'instagram' : /facebook|fb\./.test(href) ? 'facebook' : 'x'

export function SocialIcons({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {social.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} title={s.name} className="transition-colors hover:text-bronze">
          <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">{paths[kind(s.href)]}</svg>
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