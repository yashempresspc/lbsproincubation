import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, RefreshCw } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'
import { CRITERIA, GRADUATION, OBJECTIVES, ONGOING_ACTIONS, POLICY_INTRO, ROADMAP, SELECTION_STEPS } from '../data/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { asset } from '../lib/asset'

function Stepper() {
  const [active, setActive] = useState(0)
  const step = SELECTION_STEPS[active]
  const Icon = step.icon
  const last = SELECTION_STEPS.length - 1

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-12">
      {/* Step list */}
      <Reveal className="lg:col-span-5">
        <ol className="relative space-y-2" role="tablist" aria-label="Selection process steps" aria-orientation="vertical">
          <span className="absolute top-6 bottom-6 left-[27px] w-px bg-line" aria-hidden="true" />
          {SELECTION_STEPS.map((s, i) => {
            const isActive = i === active
            const done = i < active
            return (
              <li key={s.title} className="relative">
                <button
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="step-panel"
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-4 rounded-2xl border px-3 py-3 text-left transition ${
                    isActive ? 'border-brand-700/30 bg-white shadow-md shadow-brand-900/5' : 'border-transparent hover:bg-white/70'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${
                      isActive
                        ? 'bg-accent-600 text-white ring-4 ring-accent-50'
                        : done
                          ? 'bg-brand-900 text-white'
                          : 'border border-line bg-white text-slate-500'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : i + 1}
                  </span>
                  <span>
                    <span className={`block text-sm font-semibold ${isActive ? 'text-ink' : 'text-slate-700'}`}>{s.title}</span>
                    <span className="block text-xs text-slate-500">Step {i + 1} · {s.short}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </Reveal>

      {/* Step detail */}
      <Reveal delay={100} className="lg:col-span-7">
        <div
          id="step-panel"
          role="tabpanel"
          aria-labelledby={`step-tab-${active}`}
          className="card flex h-full flex-col p-6 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Step {active + 1} of {SELECTION_STEPS.length}
            </span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-accent-600 transition-[width] duration-500"
              style={{ width: `${((active + 1) / SELECTION_STEPS.length) * 100}%` }}
            />
          </div>
          <h3 key={step.title} className="mt-6 text-2xl font-bold text-ink">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-slate-600">{step.body}</p>
          {step.points && (
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {step.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 rounded-xl bg-surface px-3.5 py-3 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                  {pt}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex items-center justify-between gap-3 pt-8">
            <button
              type="button"
              className="btn-ghost !px-4"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
            </button>
            <button
              type="button"
              className="btn-dark !px-4"
              onClick={() => setActive((a) => Math.min(last, a + 1))}
              disabled={active === last}
            >
              Next step <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  )
}

const phaseTones = [
  'border-t-accent-600 text-accent-600',
  'border-t-brand-700 text-brand-700',
  'border-t-forest-700 text-forest-700',
  'border-t-brand-900 text-brand-900',
]

export default function Program() {
  useDocumentTitle('Programs & Policy')

  return (
    <>
      <PageHero
        crumb="Programs & Policy"
        eyebrow="Incubation Policy"
        title="A structured path from idea to independent enterprise"
        intro={POLICY_INTRO}
        image={asset('/images/facilities/conference-room.jpg')}
      >
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {[
            ['#objectives', 'Objectives'],
            ['#criteria', 'Selection criteria'],
            ['#process', 'Selection process'],
            ['#graduation', 'Graduation'],
            ['#roadmap', '24-month roadmap'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-medium text-white/85 hover:bg-white/10">
              {label}
            </a>
          ))}
        </nav>
      </PageHero>

      <section id="objectives" className="container-x scroll-mt-24 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Program objectives"
          title="What the incubation programme sets out to do"
          intro="By following this policy, startups and the Center work together to build sustainable, scalable businesses with long-term impact."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {OBJECTIVES.map((o, i) => (
            <FeatureCard key={o.title} item={o} index={i} compact tone={(['brand', 'accent', 'forest'] as const)[i % 3]} />
          ))}
        </div>
      </section>

      <section id="criteria" className="scroll-mt-24 border-y border-line bg-white py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Selection criteria" title="Who we select" intro="Applicants are assessed against two core criteria before entering the selection process." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {CRITERIA.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <article className="card h-full bg-gradient-to-br from-white to-brand-50 p-7">
                  <span className="font-display text-5xl font-extrabold text-brand-100">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold text-brand-900">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{c.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="container-x scroll-mt-24 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Selection process"
          title="Six steps from NDA to final decision"
          intro="Select a step to see exactly what is required at each stage."
        />
        <Stepper />
      </section>

      <section id="graduation" className="scroll-mt-24 bg-brand-900 py-20 text-white sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Graduation criteria"
            title="When a startup graduates"
            intro="Startups graduate from the programme when they meet any one of the following conditions."
            light
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {GRADUATION.map((g, i) => {
              const Icon = g.icon
              return (
                <Reveal key={g.title} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-7">
                    <Icon className="h-7 w-7 text-amber-300" aria-hidden="true" />
                    <h3 className="mt-5 text-xl font-semibold">{g.title}</h3>
                    <p className="mt-2 text-white/75">{g.body}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="roadmap" className="container-x scroll-mt-24 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Roadmap for financial sustainability"
          title="24-month sustainability & growth framework"
          intro="A phased plan that moves from assessment to long-term, self-sustaining operations."
        />
        <div className="relative mt-12">
          <div className="absolute top-[22px] right-0 left-0 hidden h-0.5 bg-gradient-to-r from-accent-600 via-brand-700 to-brand-900 lg:block" aria-hidden="true" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((p, i) => (
              <Reveal as="li" key={p.phase} delay={i * 90} className="flex flex-col">
                <div className="relative hidden h-11 lg:block" aria-hidden="true">
                  <span className={`absolute top-3 left-6 h-5 w-5 rounded-full border-4 border-white bg-current shadow ${phaseTones[i].split(' ')[1]}`} />
                </div>
                <article className={`card flex-1 border-t-4 p-6 ${phaseTones[i].split(' ')[0]}`}>
                  <p className={`text-xs font-bold tracking-widest uppercase ${phaseTones[i].split(' ')[1]}`}>
                    {p.phase} · {p.months}
                  </p>
                  <h3 className="mt-2 text-lg leading-snug font-semibold text-ink">{p.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={150}>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-dashed border-forest-700/40 bg-forest-50 p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-semibold text-forest-700">
              <RefreshCw className="h-5 w-5" aria-hidden="true" /> Ongoing actions
            </div>
            <ul className="flex flex-wrap gap-2 sm:ml-4">
              {ONGOING_ACTIONS.map((a) => (
                <li key={a} className="rounded-full border border-forest-700/20 bg-white px-3.5 py-1.5 text-sm text-slate-700">{a}</li>
              ))}
            </ul>
            <Flag className="hidden h-5 w-5 text-forest-700 sm:ml-auto sm:block" aria-hidden="true" />
          </div>
        </Reveal>
      </section>

      <CtaBanner title="Meet the criteria? Start your application." />
    </>
  )
}
