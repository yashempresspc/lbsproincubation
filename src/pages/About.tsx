import { CheckCircle2, Landmark, ScrollText, UserCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import PersonCard from '../components/PersonCard'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'
import { BOARD, COUNCIL_FORMATION, COUNCIL_MEMBER_ROLE, COUNCIL_OBJECTIVES, MENTORS, TEAM } from '../data/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { asset } from '../lib/asset'

export default function About() {
  useDocumentTitle('About & Governance')

  return (
    <>
      <PageHero
        crumb="About & Governance"
        eyebrow="About & Governance"
        title="Founded on collaboration and innovation"
        intro="We provide aspiring entrepreneurs and startups with the resources, mentorship and support needed to thrive in today's competitive landscape—serving as a hub offering incubation programmes, networking opportunities and access to funding."
        image={asset('/images/facilities/building-banner.jpg')}
      />

      {/* Governing Council */}
      <section id="council" className="container-x scroll-mt-24 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Governing Council" title="Mandate of the Council" />
            <Reveal delay={80}>
              <div className="mt-6 rounded-2xl border-l-4 border-forest-700 bg-forest-50 p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-forest-700">
                  <Landmark className="h-4 w-4" aria-hidden="true" /> Formation of the Governing Council
                </div>
                <p className="mt-3 leading-relaxed text-slate-700">{COUNCIL_FORMATION}</p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-6 lg:col-span-7">
            <Reveal>
              <div className="card p-6 sm:p-7">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <ScrollText className="h-5 w-5 text-brand-700" aria-hidden="true" /> Objectives of the Council
                </h3>
                <ol className="mt-5 space-y-3">
                  {COUNCIL_OBJECTIVES.map((o, i) => (
                    <li key={o} className="flex gap-3 text-slate-700">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-900">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{o}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="card p-6 sm:p-7">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <UserCheck className="h-5 w-5 text-accent-600" aria-hidden="true" /> Role of Council members
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {COUNCIL_MEMBER_ROLE.map((r) => (
                    <li key={r} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Board */}
      <section id="board" className="scroll-mt-24 border-y border-line bg-white py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Board members"
            title="Composition of the Governing Council"
            intro="Additional members may be appointed based on specific needs and expertise."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOARD.map((p, i) => (
              <PersonCard key={p.name} person={p} index={i} size="lg" />
            ))}
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section id="mentors" className="container-x scroll-mt-24 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Mentor advisors"
          title="Mentors who guide our founders"
          intro="Mentor advisors provide expertise across startup development, funding, industry trends and education, and contribute to master classes and knowledge sessions."
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {MENTORS.map((p, i) => (
            <PersonCard key={p.name} person={p} index={i} />
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Operations & technical team"
            title="The people running the Center day to day"
            align="center"
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {TEAM.map((p, i) => (
              <PersonCard key={p.name} person={p} index={i} size="lg" />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
