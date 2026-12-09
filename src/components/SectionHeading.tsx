import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeading({ eyebrow, title, intro, align = 'left', light = false }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className={`eyebrow ${light ? 'text-amber-300' : ''}`}>
        <span className={`h-px w-6 ${light ? 'bg-amber-300' : 'bg-accent-600'}`} />
        {eyebrow}
      </span>
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-slate-600'}`}>{intro}</p>}
    </Reveal>
  )
}
