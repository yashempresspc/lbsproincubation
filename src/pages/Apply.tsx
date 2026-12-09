import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileJson,
  Info,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Printer,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { DOC_READINESS, ENTITIES, ORG, SECTORS, SELECTION_STEPS, STAGES, SUPPORT_NEEDS } from '../data/content'
import { CONTACT_EMAIL, CONTACT_PHONE, HAS_EMAIL, HAS_PHONE, MAP_QUERY, telHref } from '../lib/contact'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { asset } from '../lib/asset'

interface FormState {
  founderName: string
  email: string
  phone: string
  ventureName: string
  stage: string
  entity: string
  sector: string
  sectorOther: string
  summary: string
  whyIncubation: string
  support: string[]
  documents: string[]
  consent: boolean
}

type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = {
  founderName: '',
  email: '',
  phone: '',
  ventureName: '',
  stage: '',
  entity: '',
  sector: '',
  sectorOther: '',
  summary: '',
  whyIncubation: '',
  support: [],
  documents: [],
  consent: false,
}

const SUMMARY_MIN = 80
const SUMMARY_MAX = 1500
const WHY_MIN = 40
const WHY_MAX = 1000
const NDA = 'Willing to Sign Mutual NDA'

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (f.founderName.trim().length < 3) e.founderName = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  const digits = f.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) e.phone = 'Please enter a valid phone number (10 digits, optionally with country code).'
  if (f.ventureName.trim().length < 2) e.ventureName = 'Please enter your venture or startup name.'
  if (!f.stage) e.stage = 'Select the current stage of your venture.'
  if (!f.entity) e.entity = 'Select your entity status.'
  if (!f.sector) e.sector = 'Select a sector or problem area.'
  if (f.sector === 'Other' && f.sectorOther.trim().length < 3) e.sectorOther = 'Please describe your sector.'
  const s = f.summary.trim().length
  if (s < SUMMARY_MIN) e.summary = `Please write at least ${SUMMARY_MIN} characters (currently ${s}).`
  if (s > SUMMARY_MAX) e.summary = `Please keep this under ${SUMMARY_MAX} characters.`
  const w = f.whyIncubation.trim().length
  if (w < WHY_MIN) e.whyIncubation = `Please write at least ${WHY_MIN} characters (currently ${w}).`
  if (w > WHY_MAX) e.whyIncubation = `Please keep this under ${WHY_MAX} characters.`
  if (f.support.length === 0) e.support = 'Select at least one type of support you need.'
  if (!f.documents.includes(NDA)) e.documents = 'Signing a mutual NDA is the first step of the LBS CII selection process.'
  if (!f.consent) e.consent = 'Please confirm the information is accurate.'
  return e
}

interface Submission {
  reference: string
  preparedAt: string
  applicant: { founderName: string; email: string; phone: string }
  venture: { name: string; stage: string; entityStatus: string; sector: string }
  executiveSummary: string
  whyLbsCiiIncubation: string
  supportRequested: string[]
  documentReadiness: Record<string, boolean>
  institution: string
}

function makeReference() {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `LBSCII-${ymd}-${rand}`
}

function toSubmission(f: FormState): Submission {
  return {
    reference: makeReference(),
    preparedAt: new Date().toISOString(),
    applicant: { founderName: f.founderName.trim(), email: f.email.trim(), phone: f.phone.trim() },
    venture: {
      name: f.ventureName.trim(),
      stage: f.stage,
      entityStatus: f.entity,
      sector: f.sector === 'Other' ? `Other — ${f.sectorOther.trim()}` : f.sector,
    },
    executiveSummary: f.summary.trim(),
    whyLbsCiiIncubation: f.whyIncubation.trim(),
    supportRequested: f.support,
    documentReadiness: Object.fromEntries(DOC_READINESS.map((d) => [d, f.documents.includes(d)])),
    institution: ORG.name,
  }
}

function toText(s: Submission) {
  const line = '-'.repeat(60)
  return [
    'L.B.S. CENTER FOR INNOVATION & INCUBATION (LBS CII)',
    'Incubation Application Summary',
    line,
    `Reference:        ${s.reference}`,
    `Prepared:         ${new Date(s.preparedAt).toLocaleString('en-IN')}`,
    line,
    'APPLICANT',
    `Founder:          ${s.applicant.founderName}`,
    `Email:            ${s.applicant.email}`,
    `Phone:            ${s.applicant.phone}`,
    '',
    'VENTURE',
    `Name:             ${s.venture.name}`,
    `Stage:            ${s.venture.stage}`,
    `Entity status:    ${s.venture.entityStatus}`,
    `Sector:           ${s.venture.sector}`,
    '',
    'EXECUTIVE SUMMARY',
    s.executiveSummary,
    '',
    'WHY LBS CII INCUBATION',
    s.whyLbsCiiIncubation,
    '',
    `Support requested: ${s.supportRequested.join(', ')}`,
    '',
    'DOCUMENT READINESS',
    ...Object.entries(s.documentReadiness).map(([k, v]) => `  [${v ? 'x' : ' '}] ${k}`),
    line,
    `${ORG.name}`,
    ORG.addressInline,
  ].join('\n')
}

function download(filename: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/* ---------- Small field primitives ---------- */

function Field({ id, label, error, hint, required, children }: { id: string; label: string; error?: string; hint?: ReactNode; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required && <span className="text-accent-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  )
}

function ChoiceGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  multiple = false,
  columns = 'sm:grid-cols-2',
}: {
  name: string
  legend: string
  options: readonly string[]
  value: string | string[]
  onChange: (v: string) => void
  error?: string
  multiple?: boolean
  columns?: string
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined} aria-invalid={!!error || undefined}>
      <legend className="field-label">
        {legend} <span className="text-accent-600" aria-hidden="true">*</span>
      </legend>
      <div className={`grid gap-2.5 ${columns}`}>
        {options.map((opt) => {
          const checked = multiple ? (value as string[]).includes(opt) : value === opt
          return (
            <label
              key={opt}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                checked ? 'border-brand-700 bg-brand-50 text-brand-900' : 'border-line bg-white text-slate-700 hover:border-slate-300'
              } has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-100`}
            >
              <input
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={opt}
                checked={checked}
                onChange={() => onChange(opt)}
                className="h-4 w-4 shrink-0 accent-brand-900"
              />
              <span className="font-medium">{opt}</span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {error}
        </p>
      )}
    </fieldset>
  )
}

function FormSection({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-center gap-3 text-lg font-semibold text-ink">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-white">{n}</span>
        {title}
      </h2>
      <div className="mt-6 grid gap-5">{children}</div>
    </section>
  )
}

/* ---------- Receipt ---------- */

function Receipt({ data, onReset }: { data: Submission; onReset: () => void }) {
  const [copied, setCopied] = useState(false)
  const text = useMemo(() => toText(data), [data])
  const fileBase = `${data.reference}-${data.venture.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
  const mailto = HAS_EMAIL
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Incubation Application — ${data.venture.name} (${data.reference})`)}&body=${encodeURIComponent(text.slice(0, 1800))}`
    : ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const row = (k: string, v: string) => (
    <div className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4">
      <dt className="text-sm text-slate-500">{k}</dt>
      <dd className="text-sm font-medium break-words text-ink sm:col-span-2">{v}</dd>
    </div>
  )

  return (
    <div className="print-area card overflow-hidden">
      <div className="bg-forest-700 px-6 py-7 text-white sm:px-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-bold outline-none" tabIndex={-1} id="receipt-heading">Application summary prepared</h2>
            <p className="mt-1 text-white/85">
              Reference <span className="font-mono font-semibold">{data.reference}</span> ·{' '}
              {new Date(data.preparedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
            </p>
          </div>
        </div>
      </div>

      <div className="no-print flex gap-3 border-b border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-900 sm:px-8">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          This website does not transmit your application. Download or print this summary and share it with the LBS CII
          incubation office {HAS_EMAIL ? 'by email' : 'in person at the Center'} to begin the process. Next step: signing a
          mutual NDA.
        </p>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <h3 className="text-xs font-semibold tracking-widest text-slate-400 uppercase">Applicant</h3>
        <dl className="mt-1 divide-y divide-line">
          {row('Founder', data.applicant.founderName)}
          {row('Email', data.applicant.email)}
          {row('Phone', data.applicant.phone)}
        </dl>
        <h3 className="mt-6 text-xs font-semibold tracking-widest text-slate-400 uppercase">Venture</h3>
        <dl className="mt-1 divide-y divide-line">
          {row('Name', data.venture.name)}
          {row('Stage', data.venture.stage)}
          {row('Entity status', data.venture.entityStatus)}
          {row('Sector', data.venture.sector)}
          {row('Support requested', data.supportRequested.join(', '))}
        </dl>
        <h3 className="mt-6 text-xs font-semibold tracking-widest text-slate-400 uppercase">Executive summary</h3>
        <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-slate-700">{data.executiveSummary}</p>
        <h3 className="mt-6 text-xs font-semibold tracking-widest text-slate-400 uppercase">Why LBS CII incubation</h3>
        <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-slate-700">{data.whyLbsCiiIncubation}</p>
        <h3 className="mt-6 text-xs font-semibold tracking-widest text-slate-400 uppercase">Document readiness</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {Object.entries(data.documentReadiness).map(([k, v]) => (
            <li key={k} className={`flex items-center gap-2 text-sm ${v ? 'text-forest-700' : 'text-slate-400'}`}>
              {v ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Clock className="h-4 w-4" aria-hidden="true" />}
              {k}
              <span className="sr-only">{v ? '(ready)' : '(pending)'}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="no-print flex flex-wrap gap-3 border-t border-line bg-surface px-6 py-5 sm:px-8">
        <button type="button" className="btn-dark" onClick={() => download(`${fileBase}.txt`, text, 'text/plain;charset=utf-8')}>
          <Download className="h-4 w-4" aria-hidden="true" /> Download .txt
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => download(`${fileBase}.json`, JSON.stringify(data, null, 2), 'application/json')}
        >
          <FileJson className="h-4 w-4" aria-hidden="true" /> Download .json
        </button>
        <button type="button" className="btn-ghost" onClick={() => window.print()}>
          <Printer className="h-4 w-4" aria-hidden="true" /> Print
        </button>
        <button type="button" className="btn-ghost" onClick={copy}>
          <Copy className="h-4 w-4" aria-hidden="true" /> {copied ? 'Copied!' : 'Copy text'}
        </button>
        {HAS_EMAIL && (
          <a href={mailto} className="btn-primary">
            <Send className="h-4 w-4" aria-hidden="true" /> Email to LBS CII
          </a>
        )}
        <button type="button" className="btn ml-auto text-slate-500 hover:text-brand-900" onClick={onReset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start a new application
        </button>
      </div>
    </div>
  )
}

/* ---------- Contact & location ---------- */

function ContactCard() {
  const q = MAP_QUERY || ORG.mapQuery
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
  const osmUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(q)}`
  const embed = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${MAP_QUERY ? 16 : 13}&output=embed`

  return (
    <div className="space-y-6">
      <Reveal>
        <div className="card overflow-hidden">
          <div className="aspect-[4/3] bg-brand-50">
            <iframe
              title={MAP_QUERY ? 'Map showing the location of LBS CII' : 'Map of the Lakshbar Bajha, Pratapganj area on Ayodhya Road'}
              src={embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
          <div className="p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <MapPin className="h-5 w-5 text-accent-600" aria-hidden="true" /> Campus location
            </h2>
            <address className="mt-3 text-sm leading-relaxed text-slate-700 not-italic">
              <span className="block font-semibold text-ink">{ORG.name}</span>
              {ORG.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-dark !px-4 !py-2.5">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
              </a>
              <a href={osmUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5">
                OpenStreetMap <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 rounded-xl bg-surface p-4 text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-700">Visiting:</span> The Center is located on the Main Ayodhya
              Highway (Lucknow – Barabanki corridor) at Lakshbar Bajha, Pratapganj. Founders are welcome to visit the
              incubation team office to discuss their application.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Contact the incubation office</h2>
          {HAS_EMAIL || HAS_PHONE ? (
            <ul className="mt-4 space-y-3 text-sm">
              {HAS_EMAIL && (
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-brand-700">
                    <Mail className="h-5 w-5 text-brand-700" aria-hidden="true" />
                    <span className="break-all">{CONTACT_EMAIL}</span>
                  </a>
                </li>
              )}
              {HAS_PHONE && (
                <li>
                  <a href={telHref(CONTACT_PHONE)} className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-brand-700">
                    <Phone className="h-5 w-5 text-brand-700" aria-hidden="true" />
                    {CONTACT_PHONE}
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <div className="mt-4 flex gap-3 rounded-xl border border-dashed border-line bg-surface p-4 text-sm text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <p>
                Official email and phone details are being finalised. In the meantime, please visit the incubation team office
                at the address above with your printed application summary.
              </p>
            </div>
          )}
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ShieldCheck className="h-5 w-5 text-forest-700" aria-hidden="true" /> What happens next
          </h2>
          <ol className="mt-4 space-y-3">
            {SELECTION_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3 text-sm text-slate-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-900">{i + 1}</span>
                {s.title}
              </li>
            ))}
          </ol>
          <Link to="/program#process" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-900">
            Read the full selection process →
          </Link>
        </div>
      </Reveal>
    </div>
  )
}

/* ---------- Page ---------- */

export default function Apply() {
  useDocumentTitle('Apply for Incubation')
  const [form, setForm] = useState<FormState>(EMPTY)
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState<Submission | null>(null)
  const formTop = useRef<HTMLDivElement>(null)

  const errors = useMemo(() => validate(form), [form])
  const shown: Errors = touched ? errors : {}

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }))
  const toggle = (k: 'support' | 'documents', v: string) =>
    setForm((f) => ({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] }))

  const aria = (k: keyof FormState) => ({
    'aria-invalid': !!shown[k] || undefined,
    'aria-describedby': shown[k] ? `${k}-error` : undefined,
  })

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(form)
    const first = Object.keys(errs)[0]
    if (first) {
      const el = document.querySelector<HTMLElement>(`[name="${first}"]`)
      el?.focus({ preventScroll: true })
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitted(toSubmission(form))
    window.setTimeout(() => {
      formTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      document.getElementById('receipt-heading')?.focus({ preventScroll: true })
    }, 50)
  }

  const reset = () => {
    setForm(EMPTY)
    setTouched(false)
    setSubmitted(null)
    formTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const errorCount = Object.keys(shown).length
  const inputCls = (k: keyof FormState) => `field ${shown[k] ? 'field-error' : ''}`

  return (
    <>
      <PageHero
        crumb="Apply for Incubation"
        eyebrow="Apply for incubation"
        title="Tell us about your venture"
        intro="This intake form mirrors LBS CII's selection requirements. Complete it to prepare an application summary you can download, print and share with the incubation office."
        image={asset('/images/facilities/coworking-glass.jpg')}
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div ref={formTop} className="scroll-mt-24 lg:col-span-7 xl:col-span-8">
            {submitted ? (
              <Receipt data={submitted} onReset={reset} />
            ) : (
              <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-8" aria-describedby="form-note">
                <p id="form-note" className="mb-8 flex gap-2 text-sm text-slate-500">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Fields marked <span className="text-accent-600">*</span> are required. Your details stay in your browser.
                  </span>
                </p>

                {errorCount > 0 && (
                  <div role="alert" className="mb-8 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    Please correct {errorCount} {errorCount === 1 ? 'field' : 'fields'} highlighted below.
                  </div>
                )}

                <div className="grid gap-10">
                  <FormSection n={1} title="Founder details">
                    <Field id="founderName" label="Founder full name" required error={shown.founderName}>
                      <input id="founderName" name="founderName" autoComplete="name" className={inputCls('founderName')} value={form.founderName} onChange={(e) => set('founderName', e.target.value)} {...aria('founderName')} />
                    </Field>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="email" label="Email" required error={shown.email}>
                        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className={inputCls('email')} value={form.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />
                      </Field>
                      <Field id="phone" label="Phone number" required error={shown.phone}>
                        <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className={inputCls('phone')} value={form.phone} onChange={(e) => set('phone', e.target.value)} {...aria('phone')} />
                      </Field>
                    </div>
                  </FormSection>

                  <FormSection n={2} title="Venture profile">
                    <Field id="ventureName" label="Venture / startup name" required error={shown.ventureName}>
                      <input id="ventureName" name="ventureName" autoComplete="organization" className={inputCls('ventureName')} value={form.ventureName} onChange={(e) => set('ventureName', e.target.value)} {...aria('ventureName')} />
                    </Field>
                    <ChoiceGroup name="stage" legend="Stage" options={STAGES} value={form.stage} onChange={(v) => set('stage', v)} error={shown.stage} columns="grid-cols-2 lg:grid-cols-4" />
                    <Field id="entity" label="Entity status" required error={shown.entity}>
                      <select id="entity" name="entity" className={inputCls('entity')} value={form.entity} onChange={(e) => set('entity', e.target.value)} {...aria('entity')}>
                        <option value="">Select entity status…</option>
                        {ENTITIES.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                    <Field id="sector" label="Sector / problem area" required error={shown.sector}>
                      <select id="sector" name="sector" className={inputCls('sector')} value={form.sector} onChange={(e) => set('sector', e.target.value)} {...aria('sector')}>
                        <option value="">Select a sector…</option>
                        {SECTORS.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>
                    {form.sector === 'Other' && (
                      <Field id="sectorOther" label="Describe your sector" required error={shown.sectorOther}>
                        <input id="sectorOther" name="sectorOther" className={inputCls('sectorOther')} value={form.sectorOther} onChange={(e) => set('sectorOther', e.target.value)} {...aria('sectorOther')} />
                      </Field>
                    )}
                  </FormSection>

                  <FormSection n={3} title="Your proposal">
                    <Field
                      id="summary"
                      label="Executive summary"
                      required
                      error={shown.summary}
                      hint={`The problem, your solution, target market and business model. ${form.summary.trim().length}/${SUMMARY_MAX}`}
                    >
                      <textarea id="summary" name="summary" rows={6} maxLength={SUMMARY_MAX + 200} className={inputCls('summary')} value={form.summary} onChange={(e) => set('summary', e.target.value)} {...aria('summary')} />
                    </Field>
                    <Field
                      id="whyIncubation"
                      label="Why do you need LBS CII incubation?"
                      required
                      error={shown.whyIncubation}
                      hint={`Explain the specific gaps incubation would close for you. ${form.whyIncubation.trim().length}/${WHY_MAX}`}
                    >
                      <textarea id="whyIncubation" name="whyIncubation" rows={4} maxLength={WHY_MAX + 200} className={inputCls('whyIncubation')} value={form.whyIncubation} onChange={(e) => set('whyIncubation', e.target.value)} {...aria('whyIncubation')} />
                    </Field>
                    <ChoiceGroup name="support" legend="Support you are seeking" options={SUPPORT_NEEDS} value={form.support} onChange={(v) => toggle('support', v)} error={shown.support} multiple columns="grid-cols-2" />
                  </FormSection>

                  <FormSection n={4} title="Document readiness">
                    <p className="-mt-2 text-sm text-slate-500">
                      The application package requires a detailed business plan, tax returns for the previous three years (if
                      applicable) and corporate structure, bylaws &amp; ownership details. Tick what you have ready.
                    </p>
                    <ChoiceGroup name="documents" legend="Documents & agreements" options={DOC_READINESS} value={form.documents} onChange={(v) => toggle('documents', v)} error={shown.documents} multiple />
                    <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={(e) => set('consent', e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-brand-900"
                        {...aria('consent')}
                      />
                      <span>
                        I confirm that the information provided is accurate, and I understand that selection is subject to the
                        LBS CII expert committee evaluation, due diligence and final decision.{' '}
                        <span className="text-accent-600" aria-hidden="true">*</span>
                      </span>
                    </label>
                    {shown.consent && (
                      <p id="consent-error" className="-mt-3 flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> {shown.consent}
                      </p>
                    )}
                  </FormSection>
                </div>

                <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button type="button" className="btn text-slate-500 hover:text-brand-900" onClick={reset}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear form
                  </button>
                  <button type="submit" className="btn-primary">
                    Prepare application summary <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="no-print lg:col-span-5 xl:col-span-4">
            <ContactCard />
          </aside>
        </div>
      </section>
    </>
  )
}
