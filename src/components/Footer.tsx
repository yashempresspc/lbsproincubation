import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { NAV, ORG } from '../data/content'
import { CONTACT_EMAIL, CONTACT_PHONE, HAS_EMAIL, HAS_PHONE, telHref } from '../lib/contact'
import { LogoFull } from './Logo'

const policyLinks = [
  { to: '/program#objectives', label: 'Program Objectives' },
  { to: '/program#criteria', label: 'Selection Criteria' },
  { to: '/program#process', label: '6-Step Selection Process' },
  { to: '/program#graduation', label: 'Graduation Criteria' },
  { to: '/program#roadmap', label: '24-Month Roadmap' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-950 text-white/75">
      <div className="container-x grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-flex rounded-2xl bg-white px-6 py-5 shadow-sm">
            <LogoFull className="h-36 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Fostering a dynamic ecosystem that nurtures creativity, entrepreneurship and sustainable development for aspiring
            innovators and startups.
          </p>
          <address className="mt-6 flex items-start gap-3 text-sm not-italic">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              {ORG.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </span>
          </address>
          {(HAS_EMAIL || HAS_PHONE) && (
            <ul className="mt-4 space-y-2 text-sm">
              {HAS_EMAIL && (
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">{CONTACT_EMAIL}</a>
                </li>
              )}
              {HAS_PHONE && (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <a href={telHref(CONTACT_PHONE)} className="hover:text-white">{CONTACT_PHONE}</a>
                </li>
              )}
            </ul>
          )}
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold tracking-wide text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold tracking-wide text-white">Incubation Policy</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {policyLinks.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold tracking-wide text-white">Policy at a glance</h2>
          <p className="mt-4 text-sm leading-relaxed">
            Startups are selected on <span className="text-white">need for incubation services</span> and{' '}
            <span className="text-white">business viability</span>, and graduate on self-sustenance, investor funding or a
            business exit.
          </p>
          <Link to="/apply" className="btn-primary mt-5 !py-2.5">Apply for Incubation</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {ORG.name}. All rights reserved.</p>
          <p>{ORG.addressInline}</p>
        </div>
      </div>
    </footer>
  )
}
