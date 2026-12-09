import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface Props {
  eyebrow: string
  title: ReactNode
  intro: ReactNode
  crumb: string
  image?: string
  children?: ReactNode
}

export default function PageHero({ eyebrow, title, intro, crumb, image, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      {image && (
        <>
          <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-900/95 to-brand-900/70" />
        </>
      )}
      <div className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-x relative pt-32 pb-16 sm:pt-36 sm:pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-white/60">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-white/90">{crumb}</span>
        </nav>
        <p className="eyebrow mt-6 text-amber-300">
          <span className="h-px w-6 bg-amber-300" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
        {children}
      </div>
    </section>
  )
}
