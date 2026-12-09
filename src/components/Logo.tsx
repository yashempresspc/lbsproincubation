import { asset } from '../lib/asset'

interface Props {
  className?: string
  light?: boolean
}

/** Official LBS CII mark (head symbol), cropped from /logo.png. */
export function LogoMark({ className = 'h-11 w-11' }: { className?: string }) {
  return <img src={asset('/images/logo-mark.png')} alt="" aria-hidden="true" width={165} height={165} className={`object-contain ${className}`} />
}

/** Full official lockup: mark + "L.B.S. Centre for Innovation & Incubation". */
export function LogoFull({ className = 'h-28 w-auto' }: { className?: string }) {
  return (
    <img
      src={asset('/images/logo-full.png')}
      alt="L.B.S. Centre for Innovation & Incubation logo"
      width={488}
      height={431}
      loading="lazy"
      className={`object-contain ${className}`}
    />
  )
}

export default function Logo({ className = '', light = false }: Props) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-[15px] font-bold tracking-tight ${light ? 'text-white' : 'text-brand-900'}`}>
          LBS CII
        </span>
        <span className={`text-[11px] font-medium sm:text-xs ${light ? 'text-white/70' : 'text-slate-500'}`}>
          L.B.S. Center for Innovation &amp; Incubation
        </span>
      </span>
    </span>
  )
}
