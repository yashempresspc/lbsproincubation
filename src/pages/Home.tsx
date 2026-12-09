import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Compass, Eye, MapPin, Quote, Target } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import CtaBanner from '../components/CtaBanner'
import { BOARD, FACILITIES, MENTORS, MISSION, PILLARS, SERVICES, TEAM, VALUES, VISION } from '../data/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { initials } from '../lib/initials'
import { asset } from '../lib/asset'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[72px]">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]" />
      <div className="container-x relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-xs font-medium text-brand-900">
              <MapPin className="h-3.5 w-3.5 text-accent-600" aria-hidden="true" />
              Lakshbar Bajha, Pratapganj • Ayodhya Road, Lucknow
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold text-ink sm:text-5xl lg:text-[3.5rem]">
              Where Visionary Ideas <span className="text-brand-700">Transform</span> Into{' '}
              <span className="relative whitespace-nowrap text-accent-600">
                Reality
                <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M2 9C50 3 150 2 198 7" stroke="#1E6B38" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              L.B.S. Center for Innovation &amp; Incubation (LBS CII) fosters a dynamic ecosystem that nurtures creativity,
              entrepreneurship, and sustainable development—equipping aspiring innovators and startups with infrastructure,
              mentorship, and funding access.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/apply" className="btn-primary">
                Apply for Incubation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/infrastructure" className="btn-ghost">
                <Building2 className="h-4 w-4" aria-hidden="true" /> Explore Infrastructure
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-6">
          <div className="relative">
            <div className="absolute -inset-3 -z-0 rounded-[2rem] bg-gradient-to-br from-brand-100 via-white to-accent-50 sm:-inset-4" />
            <figure className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-brand-900/10">
              <img
                src={asset('/images/facilities/building-entrance.jpg')}
                alt="Front entrance of the L.B.S. Center for Innovation & Incubation building on Main Ayodhya Highway"
                width={1805}
                height={1161}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 to-transparent px-5 pt-14 pb-4 text-sm text-white">
                <span className="font-semibold">LBS CII Main Building</span>
                <span className="block text-white/75">Main Ayodhya Highway, Lakshbar Bajha, Pratapganj</span>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="container-x py-20 sm:py-24">
      <SectionHeading
        eyebrow="Key identified areas"
        title="Four pillars of the LBS CII ecosystem"
        intro="Everything at the Center is organised around the support founders need most in their earliest, most decisive years."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p, i) => (
          <FeatureCard key={p.title} item={p} index={i} tone={(['brand', 'accent', 'forest', 'brand'] as const)[i]} />
        ))}
      </div>
    </section>
  )
}

function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 text-white sm:py-24">
      <div className="bg-grid absolute inset-0 opacity-25" />
      <div className="container-x relative">
        <SectionHeading eyebrow="Vision, mission & values" title="Purpose that guides every programme" light />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-300/15 text-amber-300">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">Vision</h3>
              <Quote className="mt-4 h-6 w-6 text-white/30" aria-hidden="true" />
              <p className="mt-2 text-lg leading-relaxed text-white/90">{VISION}</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-3">
            <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-300">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">Mission</h3>
              <ol className="mt-5 space-y-4">
                {MISSION.map((m, i) => (
                  <li key={m} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-amber-300">
                      {i + 1}
                    </span>
                    <p className="leading-relaxed text-white/85">{m}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => {
            const Icon = v.icon
            return (
              <Reveal key={v.title} delay={i * 70}>
                <div className="flex h-full gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <div>
                    <h4 className="font-semibold">{v.title}</h4>
                    <p className="mt-1 text-sm text-white/70">{v.body}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="container-x py-20 sm:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Incubation support & services"
          title="Seven services, one integrated programme"
          intro="Incubated startups receive structured support across business, technology, capital and compliance."
        />
        <Reveal>
          <Link to="/program" className="btn-ghost shrink-0">
            View Incubation Policy <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <FeatureCard key={s.title} item={s} index={i} compact tone={i % 2 ? 'accent' : 'brand'} />
        ))}
        <Reveal delay={SERVICES.length * 70} className="h-full">
          <Link
            to="/apply"
            className="group flex h-full flex-col justify-between rounded-2xl bg-accent-600 p-5 text-white transition hover:bg-accent-700"
          >
            <Compass className="h-6 w-6" aria-hidden="true" />
            <div className="mt-8">
              <p className="font-display text-lg font-semibold">Need one of these?</p>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/85">
                Start your application <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </p>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function InfraPreview() {
  const picks = FACILITIES.slice(1, 6)
  return (
    <section className="border-y border-line bg-white py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="On campus"
            title="Real spaces to build, meet and pitch"
            intro="A dedicated block on the Main Ayodhya Highway with co-working, conference, lab and event facilities."
          />
          <Reveal>
            <Link to="/infrastructure" className="btn-ghost shrink-0">
              Tour the Facilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid auto-rows-[200px] gap-4 sm:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-4">
          {picks.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 60}
              className={i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''}
            >
              <Link to="/infrastructure" className="group relative block h-full overflow-hidden rounded-2xl">
                <img
                  src={f.image}
                  alt={f.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 font-display font-semibold text-white">{f.title}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function LeadershipPreview() {
  const people = [...BOARD, ...MENTORS, ...TEAM]
  return (
    <section className="container-x py-20 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Leadership & governance"
            title="Guided by a Governing Council and mentor advisors"
            intro="The Governing Council oversees the Center's strategic direction, operations, funding and partnership decisions, and regulatory compliance—supported by mentor advisors and a dedicated incubation team."
          />
          <Reveal delay={100}>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs text-slate-500">Board members</dt>
                <dd className="font-display text-3xl font-bold text-brand-900">{BOARD.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Mentor advisors</dt>
                <dd className="font-display text-3xl font-bold text-brand-900">{MENTORS.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Operations team</dt>
                <dd className="font-display text-3xl font-bold text-brand-900">{TEAM.length}</dd>
              </div>
            </dl>
            <Link to="/about" className="btn-dark mt-8">
              Meet the Council &amp; Team <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <ul className="grid grid-cols-4 gap-3 sm:gap-4" aria-label="Leadership and team">
            {people.map((p) => (
              <li key={p.name} className="group relative">
                {p.photo ? (
                  <img
                    src={p.photo}
                    alt={p.name}
                    title={`${p.name} — ${p.role}`}
                    loading="lazy"
                    className="aspect-square w-full rounded-2xl border border-line object-cover object-top grayscale-[35%] transition group-hover:grayscale-0"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={p.name}
                    title={`${p.name} — ${p.role}`}
                    className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-brand-900 to-brand-700 font-display text-xl font-bold text-white"
                  >
                    {initials(p.name)}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  useDocumentTitle('')
  return (
    <>
      <Hero />
      <Pillars />
      <VisionMission />
      <Services />
      <InfraPreview />
      <LeadershipPreview />
      <CtaBanner />
    </>
  )
}
