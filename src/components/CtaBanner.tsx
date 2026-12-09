import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import Reveal from './Reveal'

interface Props {
  title?: string
  body?: string
}

export default function CtaBanner({
  title = 'Ready to build your venture with LBS CII?',
  body = 'Share your idea with our incubation team. Shortlisted founders proceed through a mutual NDA, expert committee evaluation and a business plan presentation.',
}: Props) {
  return (
    <section className="container-x py-16 sm:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="bg-grid absolute inset-0 opacity-30" />
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-600/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-forest-700/30 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
              <p className="mt-3 text-white/75">{body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/apply" className="btn-primary">
                Apply for Incubation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/program" className="btn-outline-light">
                <FileText className="h-4 w-4" aria-hidden="true" /> Read the Policy
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
