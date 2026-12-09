import type { Person } from '../data/content'
import Reveal from './Reveal'
import { initials } from '../lib/initials'

const ring = ['ring-brand-700', 'ring-accent-600', 'ring-forest-700'] as const

interface Props {
  person: Person
  index?: number
  size?: 'md' | 'lg'
}

export default function PersonCard({ person, index = 0, size = 'md' }: Props) {
  const dim = size === 'lg' ? 'h-32 w-32' : 'h-28 w-28'
  return (
    <Reveal delay={index * 70} className="h-full">
      <figure className="card flex h-full flex-col items-center px-5 pt-7 pb-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/5">
        <div className={`relative ${dim} rounded-full ring-4 ring-offset-4 ring-offset-white ${ring[index % ring.length]}`}>
          {person.photo ? (
            <img
              src={person.photo}
              alt={`Portrait of ${person.name}`}
              loading="lazy"
              width={256}
              height={256}
              className="h-full w-full rounded-full object-cover object-top"
            />
          ) : (
            <div
              role="img"
              aria-label={`${person.name} (photo not available)`}
              className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-brand-900 to-brand-700 font-display text-3xl font-bold text-white"
            >
              {initials(person.name)}
            </div>
          )}
        </div>
        <figcaption className="mt-5">
          <p className="font-display text-base font-semibold text-ink">{person.name}</p>
          <p className="mt-1 text-sm text-brand-700">{person.role}</p>
        </figcaption>
      </figure>
    </Reveal>
  )
}
