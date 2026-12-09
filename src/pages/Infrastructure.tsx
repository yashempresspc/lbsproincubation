import { useMemo, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'
import CtaBanner from '../components/CtaBanner'
import { FACILITIES, FACILITY_CATEGORIES, GALLERY, ORG } from '../data/content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { asset } from '../lib/asset'

type Filter = (typeof FACILITY_CATEGORIES)[number]

export default function Infrastructure() {
  useDocumentTitle('Infrastructure')
  const [filter, setFilter] = useState<Filter>('All')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const items = useMemo(() => (filter === 'All' ? GALLERY : GALLERY.filter((g) => g.category === filter)), [filter])

  return (
    <>
      <PageHero
        crumb="Infrastructure"
        eyebrow="Infrastructure & facilities"
        title="A dedicated innovation block on the Ayodhya Highway"
        intro={`Co-working, conference, computing and event spaces under one roof at ${ORG.addressInline}.`}
        image={asset('/images/facilities/reception-lounge.jpg')}
      />

      <section className="container-x py-20 sm:py-24">
        <SectionHeading eyebrow="Facilities" title="What founders get access to" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="card group h-full overflow-hidden transition hover:shadow-lg hover:shadow-brand-900/5">
                <div className="aspect-[16/10] overflow-hidden bg-brand-50">
                  <img src={f.image} alt={f.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-accent-600">0{i + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="gallery" className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Campus gallery"
            title="Inside LBS CII"
            intro="Photographs of the Center's building and facilities. Select any photo to enlarge it."
          />

          <div role="toolbar" aria-label="Filter photos by category" className="no-print mt-8 flex gap-2 overflow-x-auto pb-2">
            {FACILITY_CATEGORIES.map((c) => {
              const count = c === 'All' ? GALLERY.length : GALLERY.filter((g) => g.category === c).length
              const active = c === filter
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(c)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                    active ? 'border-brand-900 bg-brand-900 text-white' : 'border-line bg-white text-slate-600 hover:border-brand-700 hover:text-brand-900'
                  }`}
                >
                  {c} <span className={active ? 'text-white/60' : 'text-slate-400'}>({count})</span>
                </button>
              )
            })}
          </div>

          <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((g, i) => (
              <li key={g.src} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-brand-50 text-left"
                  aria-label={`Enlarge photo: ${g.title}`}
                >
                  <img
                    src={g.src}
                    alt={g.title}
                    width={g.w}
                    height={g.h}
                    loading="lazy"
                    className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-transparent to-transparent opacity-90" />
                  <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-900 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="absolute right-4 bottom-4 left-4 text-white">
                    <span className="block text-[11px] font-semibold tracking-widest text-amber-300 uppercase">{g.category}</span>
                    <span className="block font-display font-semibold">{g.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />

      <CtaBanner title="Want to work from these spaces?" body="Incubated startups receive access to co-working, conference, lab and event facilities as part of the programme." />
    </>
  )
}
