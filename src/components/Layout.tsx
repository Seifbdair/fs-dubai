import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { INSTITUTE, SUBTITLE, KHDA, qualMenu } from '../data/instituteData'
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

function Navbar() {
  const [hover, setHover] = useState('')
  const { pathname } = useLocation()
  useEffect(() => { setHover('') }, [pathname])
  const cls = ({ isActive }: { isActive: boolean }) => `shrink-0 whitespace-nowrap rounded-md border-b-2 px-1 py-1 text-[13px] font-bold transition-all duration-200 md:text-[14px] xl:px-1.5 xl:py-1 xl:text-[15px] min-[1500px]:text-[16px] ${isActive ? 'border-bronze bg-bronze/10 text-[#8A6A1F]' : 'border-transparent text-ink hover:-translate-y-0.5 hover:bg-bronze/20 hover:text-[#8A6A1F]'}`
  // على شاشات اللمس الكبيرة: أول نقرة تفتح القائمة الفرعية، والثانية تنتقل للصفحة
  const tap = (to: string) => (e: MouseEvent) => {
    if (dd[to] && window.matchMedia('(min-width:768px) and (hover: none)').matches && hover !== to) { e.preventDefault(); setHover(to) }
  }
  return (
    <>
      <div className="bg-[#120D0A] text-xs text-[#D7D1C3]"><div className={`${wrap} flex flex-wrap justify-between gap-2 py-1.5`}>
        <span>دبي، الإمارات العربية المتحدة · تصريح هيئة المعرفة والتنمية البشرية (KHDA): {KHDA}</span>
        <SocialIcons dark /></div></div>
      <header className="sticky top-0 z-50 border-b border-line bg-paper shadow-soft">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center gap-1 px-2 py-1 md:flex-row md:gap-2">
          <Link to="/" aria-label={INSTITUTE} className="flex shrink-0 items-center gap-3">
          <img src="/assets/logo.png" alt="شعار المعهد" className="h-16 w-auto mix-blend-multiply md:h-20 xl:h-28" />
          <span className="flex flex-col items-center gap-0">
            <b dir="ltr" className="font-serif text-xs font-bold uppercase leading-none tracking-[.14em] text-ink md:text-sm xl:text-lg">Foreign Strategic</b>
            <span dir="ltr" className="font-serif text-[7px] font-semibold uppercase leading-none tracking-[.2em] text-bronze xl:text-[10px]">For Educational Service L.L.C Institute</span>
            <img src="/assets/fs-name.png" alt={INSTITUTE} className="-mt-1 h-9 w-auto mix-blend-multiply md:h-11 xl:h-[4.5rem]" />
          </span>
        </Link>
          <nav aria-label="القائمة الرئيسية" className="flex w-full min-w-0 flex-1 items-center justify-start overflow-x-auto md:w-auto md:flex-wrap md:justify-center md:overflow-visible min-[1400px]:flex-nowrap">
            <ul className="flex items-center gap-0.5 md:flex-wrap md:justify-center min-[1400px]:flex-nowrap">{links.map(([to, l], i) => (
              <li key={to} className="relative shrink-0" onMouseEnter={() => setHover(to)} onMouseLeave={() => setHover('')}>
                <NavLink to={to} end={to === '/'} onClick={tap(to)} className={cls}>{l}{dd[to] && <ChevronDown size={11} className="ms-0.5 hidden md:inline" />}</NavLink>
                {dd[to] && hover === to && <ul className={`absolute top-full z-50 hidden w-72 max-w-[calc(100vw-1.5rem)] rounded-md border border-bronze/50 bg-slate py-2 shadow-soft md:block ${i < 5 ? 'start-0' : 'end-0'}`}>
                  {dd[to].map((d) => <li key={d.to}><Link to={d.to} className="block px-4 py-2 text-sm font-semibold text-[#E8E2D9] hover:bg-bronze/10 hover:text-bronzeHi">{d.l}</Link></li>)}</ul>}
              </li>))}</ul>
            <Link to="/contact" className="ms-2 shrink-0 whitespace-nowrap rounded-md bg-bronze px-3 py-1.5 text-[13px] font-bold text-slate transition-all duration-200 hover:-translate-y-0.5 hover:bg-bronzeHi hover:shadow-soft md:text-[14px] xl:ms-2 xl:px-3 xl:py-1.5 xl:text-[15px] min-[1500px]:text-[16px]">تواصل معنا</Link>
          </nav>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="border-t-2 border-bronze bg-[#17100B] py-12 text-white/80"><div className={`${wrap} grid gap-8 md:grid-cols-3`}>
      <div><b className="block text-white">{INSTITUTE}</b><span className="text-sm">{SUBTITLE}</span><p className="mt-3 text-lg text-bronzeHi">المعرفة. الاحترافية. التميز.</p></div>
      <div className="grid grid-cols-2 gap-1 text-sm">{links.concat([['/contact', 'تواصل معنا']]).map(([to, l]) => <Link key={to} to={to} className="hover:text-bronzeHi">{l}</Link>)}</div>
      <div className="text-sm"><p>دبي، الإمارات العربية المتحدة</p><p>تصريح KHDA: {KHDA}</p></div></div>
      <p className="mt-8 text-center text-xs">© {new Date().getFullYear()} {INSTITUTE}. جميع الحقوق محفوظة.</p></footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  return <><ScrollToTop /><Navbar /><main className="min-h-[70vh]"><Outlet />
    {pathname !== '/' && <div className={`${wrap} pb-16`}><BackButton /></div>}</main><Footer /></>
}