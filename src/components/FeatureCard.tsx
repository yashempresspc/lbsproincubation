import type { Feature } from '../data/content'
import Reveal from './Reveal'

const tones = {
  brand: 'bg-brand-50 text-brand-900',
  accent: 'bg-accent-50 text-accent-600',
  forest: 'bg-forest-50 text-forest-700',
} as const

interface Props {
  item: Feature
  index?: number
  tone?: keyof typeof tones
  compact?: boolean
}

export default function FeatureCard({ item, index = 0, tone = 'brand', compact = false }: Props) {
  const Icon = item.icon
  return (
    <Reveal delay={index * 70} className="h-full">
      <article className={`card group h-full transition duration-300 hover:-translate-y-1 hover:border-brand-700/30 hover:shadow-lg hover:shadow-brand-900/5 ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className={`mt-4 font-semibold text-ink ${compact ? 'text-base' : 'text-lg'}`}>{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
      </article>
    </Reveal>
  )
}
