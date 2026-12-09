import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { NAV } from '../data/content'
import Logo from './Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-line/80 bg-white/80 shadow-sm shadow-brand-900/5 backdrop-blur-xl'
          : 'border-b border-white/40 bg-white/85 backdrop-blur-md'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="LBS CII home" className="min-w-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-3 ${
                  isActive ? 'text-brand-900' : 'text-slate-600 hover:text-brand-900'
                } after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent-600 after:transition-transform ${
                  isActive ? 'after:scale-x-100' : 'after:scale-x-0'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/apply" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Apply Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-brand-900 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-line bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[calc(100dvh-72px)] opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-4">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-brand-50 text-brand-900' : 'text-slate-700 hover:bg-surface'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/apply" tabIndex={open ? 0 : -1} className="btn-primary mt-3">
            Apply Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
