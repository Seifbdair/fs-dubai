import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { CONTACT, INSTITUTE, SUBTITLE, KHDA, qualMenu } from '../data/instituteData'
import { TrackIcon } from './icons'
import { BackButton, SocialIcons, wrap } from './ui'

// يحفظ موضع التمرير لكل صفحة: عند «عودة» يرجع لنفس المكان، وعند فتح صفحة جديدة يبدأ من الأعلى
const scrollMemory = new Map<string, number>()
const jump = (y: number) => { const el = document.documentElement; el.style.scrollBehavior = 'auto'; window.scrollTo(0, y); el.style.scrollBehavior = '' }

export function ScrollToTop() {
  const { key, hash } = useLocation()
  const type = useNavigationType()
  const current = useRef(key)
  useEffect(() => {
    const save = () => scrollMemory.set(current.current, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])
  useLayoutEffect(() => {
    current.current = key
    const saved = scrollMemory.get(key)
    if (type === 'POP' && saved !== undefined) jump(saved)
    else {
      // رابط فيه #: انتقل إلى العنصر إن وُجد، وإلا ابدأ من أعلى الصفحة
      const el = hash ? document.getElementById(hash.slice(1)) : null
      jump(el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 120) : 0)
    }
  }, [key])
  return null
}

const dd: Record<string, { l: string; to: string }[]> = {
  '/qualifications': qualMenu.map((q) => ({ l: q.label, to: `/qualifications?track=${q.track}` })),
  '/human-capital': [{ l: 'المؤسس', to: '/human-capital#founder' }, { l: 'الإدارة', to: '/human-capital#management' }, { l: 'المدربون', to: '/human-capital#trainers' }],
}
const links = [['/', 'الرئيسية'], ['/about', 'من نحن'], ['/qualifications', 'المؤهلات'], ['/healthcare', 'التدريب الصحي'], ['/accreditation', 'الاعتماد'], ['/partners', 'الشركاء الاستراتيجيون'], ['/human-capital', 'رأس المال البشري'], ['/media', 'المركز الإعلامي'], ['/resources', 'المصادر']]

const Brand = () => (
  <Link to="/" aria-label={INSTITUTE} className="flex shrink-0 items-center gap-2.5">
    <img src="/assets/lll.png" alt="شعار المعهد" className="h-12 w-12 min-[1200px]:h-14 min-[1200px]:w-14" />
    <span className="flex flex-col items-center">
      <b dir="ltr" className="font-serif text-[13px] leading-none tracking-[.1em] text-white">FOREIGN STRATEGIC</b>
      <img src="/assets/fs-name.png" alt="" className="mt-0.5 h-9 w-auto brightness-0 invert min-[1200px]:h-10" />
    </span>
  </Link>
)

function Navbar() {
  const [hover, setHover] = useState('')
  const [open, setOpen] = useState(false)
  const { pathname, search } = useLocation()
  useEffect(() => { setHover(''); setOpen(false) }, [pathname, search])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setHover('') } }
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [open])
  // على شاشات اللمس الكبيرة: أول نقرة تفتح القائمة الفرعية، والثانية تنتقل للصفحة
  const tap = (to: string) => (e: MouseEvent) => {
    if (dd[to] && window.matchMedia('(hover: none)').matches && hover !== to) { e.preventDefault(); setHover(to) }
  }
  return (
    <header className="fixed inset-x-0 top-3 z-[70] px-3">
      <div className="glass mx-auto flex max-w-[1340px] items-center justify-between gap-3 rounded-full py-2 pe-2.5 ps-3 shadow-[0_20px_60px_-25px_rgba(0,0,0,.9)]">
        <Brand />
        <nav aria-label="القائمة الرئيسية" className="hidden min-[1200px]:block">
          <ul className="flex items-center">{links.map(([to, l]) => (
            <li key={to} className="relative" onMouseEnter={() => setHover(to)} onMouseLeave={() => setHover('')} onFocus={() => setHover(to)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHover('') }}>
              <NavLink to={to} end={to === '/'} onClick={tap(to)} className={({ isActive }) => `relative flex items-center gap-0.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-bold leading-normal transition-colors min-[1320px]:px-3 min-[1320px]:text-[15.5px] ${isActive ? 'text-ink' : 'text-[#DCE4F8] hover:text-goldHi'}`}>
                {({ isActive }) => <>{isActive && <motion.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 34 }} className="absolute inset-0 rounded-full bg-gradient-to-b from-goldHi to-gold" />}
                  <span className="relative">{l}</span>{dd[to] && <ChevronDown size={14} className={`relative transition-transform ${hover === to ? 'rotate-180' : ''}`} />}</>}
              </NavLink>
              <AnimatePresence>{dd[to] && hover === to && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: .18 }} className="absolute start-0 top-full pt-4">
                  <ul className={`grid gap-1 rounded-[1.8rem] border border-white/15 bg-[#0A1335] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,.9)] ${dd[to].length > 4 ? 'w-[680px] grid-cols-2' : 'w-56'}`}>
                    {dd[to].map((d) => <li key={d.to}><Link to={d.to} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[17px] font-bold leading-snug text-[#DCE4F8] transition hover:bg-white/10 hover:text-goldHi">
                      {d.to.includes('track=') && <TrackIcon id={d.to.split('track=')[1]} className="h-7 w-7 text-gold" />}{d.l}</Link></li>)}
                  </ul>
                </motion.div>)}</AnimatePresence>
            </li>))}</ul>
        </nav>
        <Link to="/contact" className="btn btn-gold hidden !px-5 !py-2.5 !text-[15px] sm:inline-flex max-[1199px]:ms-auto">تواصل معنا</Link>
        <button type="button" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white min-[1200px]:hidden">{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{open && (
        <motion.nav aria-label="قائمة الجوال" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .2 }}
          className="mx-auto mt-2 max-h-[calc(100dvh-110px)] max-w-[1340px] overflow-y-auto rounded-[2rem] border border-white/15 bg-[#0A1335] p-4 min-[1200px]:hidden">
          <ul>{links.concat([['/contact', 'تواصل معنا']]).map(([to, l]) => (
            <li key={to} className="border-b border-white/10 last:border-0">
              <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block px-3 py-3 text-xl font-bold ${isActive ? 'text-gold' : 'text-white'}`}>{l}</NavLink>
              {dd[to] && <ul className="grid pb-3 sm:grid-cols-2">{dd[to].map((d) => <li key={d.to}><Link to={d.to} onClick={() => setOpen(false)} className="block rounded-xl px-6 py-2 text-mist hover:text-goldHi">{d.l}</Link></li>)}</ul>}
            </li>))}</ul>
        </motion.nav>)}</AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="dark-band relative overflow-hidden border-t border-white/10">
      <div className={`${wrap} grid gap-12 pb-12 pt-16 md:grid-cols-[1.3fr_1.2fr_1fr]`}>
        <div>
          <img src="/assets/lll.png" alt="" className="h-24 w-24" />
          <b className="mt-5 block text-xl text-white">{INSTITUTE}</b><span>{SUBTITLE}</span>
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-6 gap-y-2">{links.concat([['/contact', 'تواصل معنا']]).map(([to, l]) => <li key={to}><Link to={to} className="transition-colors hover:text-goldHi">{l}</Link></li>)}</ul>
        <div className="space-y-3">
          <p>دبي، الإمارات العربية المتحدة</p>
          <p><a href={`tel:${CONTACT.tel}`} dir="ltr" className="text-xl font-bold text-white hover:text-goldHi">{CONTACT.phone}</a></p>
          <p>تصريح هيئة المعرفة والتنمية البشرية (KHDA): <b className="text-white">{KHDA}</b></p>
          <SocialIcons dark size={20} labelClass="text-sm" className="pt-2" />
        </div>
      </div>
      <p aria-hidden="true" className="select-none whitespace-nowrap text-center text-[8.2vw] font-bold leading-[1.6] text-[#101A3C]">المعرفة. الاحترافية. التميز.</p>
      <p className="border-t border-white/10 px-5 py-6 text-center text-sm">© {new Date().getFullYear()} {INSTITUTE}. جميع الحقوق محفوظة.</p>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  return <><ScrollToTop />
    <div key={pathname} aria-hidden="true" className="curtain"><div><img src="/assets/lll.png" alt="" className="mx-auto h-24 w-24" /><i /></div></div>
    <Navbar /><main className="min-h-[70vh]"><Outlet />
    {pathname !== '/' && <div className="ice-band"><div className={`${wrap} pb-16`}><BackButton /></div></div>}</main><Footer /></>
}
