import { cn } from '@/lib/cn'
import type { Tone } from './primitives'

/**
 * Decorative layer behind a section. Sits behind the content (the section is an isolated stacking context).
 * Light tones: soft lilac and apricot sweeps in opposite corners. Dark tones: indigo band with glowing arcs.
 * `flip` mirrors it so neighbouring sections don't look identical.
 */
export function SectionDecor({ tone, flip = false }: { tone: Tone; flip?: boolean }) {
  if (tone === 'night') return <DarkBand flip={flip} />
  if (tone === 'deep')
    return (
      <>
        <LightBand flip={flip} className="dark:hidden" />
        <DarkBand flip={flip} className="hidden dark:block" />
      </>
    )
  if (tone === 'ember') return null
  return <Sweeps flip={flip} />
}

/** Warm canvas: a lilac blade sweeping in from one top corner, an apricot one from the opposite bottom corner. */
export function Sweeps({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', flip && '-scale-x-100', className)}>
      <svg className="absolute -left-px -top-px h-[300px] w-[46%] max-w-[560px] md:h-[380px]" viewBox="0 0 560 380" preserveAspectRatio="xMinYMin meet" fill="none">
        <defs>
          <linearGradient id="sw-lilac" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B79CFF" stopOpacity="0.75" />
            <stop offset="0.6" stopColor="#D9CBFF" stopOpacity="0.45" />
            <stop offset="1" stopColor="#F1EBFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sw-lilac-2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E7DEFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#E7DEFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0H470C360 40 250 110 170 200C110 268 60 310 0 330Z" fill="url(#sw-lilac)" className="opacity-80 dark:opacity-[0.18]" />
        <path d="M0 0H300C230 30 170 80 120 140C80 188 40 214 0 226Z" fill="url(#sw-lilac-2)" className="opacity-70 dark:opacity-[0.12]" />
      </svg>
      <svg className="absolute -bottom-px -right-px h-[260px] w-[40%] max-w-[480px] md:h-[320px]" viewBox="0 0 480 320" preserveAspectRatio="xMaxYMax meet" fill="none">
        <defs>
          <linearGradient id="sw-apricot" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FF8A3D" stopOpacity="0.8" />
            <stop offset="0.55" stopColor="#FFB27A" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FFE3CF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M480 320H40C150 290 260 230 340 150C390 100 430 50 480 20Z" fill="url(#sw-apricot)" className="opacity-75 dark:opacity-[0.16]" />
        <path d="M480 320H210C290 296 360 250 410 190C440 154 460 120 480 100Z" fill="#FF9E5E" className="opacity-25 dark:opacity-[0.1]" />
      </svg>
    </div>
  )
}

/** Indigo band with glowing ember and violet arcs. Always dark, in both themes. */
export function DarkBand({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', flip && '-scale-x-100', className)}>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#1F1547_0%,#150D2B_50%,#1A0E2C_100%)]" />
      <div className="absolute -left-[10%] top-[10%] h-[90%] w-[45%] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(255_106_0/0.32),transparent)]" />
      <div className="absolute -right-[8%] top-[20%] h-[80%] w-[40%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(255_106_0/0.28),transparent)]" />
      <div className="absolute left-1/2 top-[-30%] h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.4),transparent)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="db-violet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C9B6FF" stopOpacity="0" />
            <stop offset="0.35" stopColor="#B79CFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="db-ember" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFB27A" stopOpacity="0" />
            <stop offset="0.45" stopColor="#FF8A3D" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FF6A00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* left violet arc, with a soft wide glow under it */}
        <path d="M330 -20C170 120 70 300 40 520" stroke="url(#db-violet)" strokeWidth="14" strokeOpacity="0.18" vectorEffect="non-scaling-stroke" />
        <path d="M330 -20C170 120 70 300 40 520" stroke="url(#db-violet)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {/* right ember arc */}
        <path d="M1460 140C1300 190 1180 300 1120 470" stroke="url(#db-ember)" strokeWidth="16" strokeOpacity="0.2" vectorEffect="non-scaling-stroke" />
        <path d="M1460 140C1300 190 1180 300 1120 470" stroke="url(#db-ember)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

/** Light counterpart of the band: soft lilac-to-peach wash with the same arcs, drawn finer. */
export function LightBand({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', flip && '-scale-x-100', className)}>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#F7F2FF_0%,#FFF9F4_50%,#FFF1E6_100%)]" />
      <div className="absolute -left-[10%] top-[10%] h-[90%] w-[45%] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(255_158_94/0.28),transparent)]" />
      <div className="absolute -right-[8%] top-[20%] h-[80%] w-[40%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(255_158_94/0.26),transparent)]" />
      <div className="absolute left-1/2 top-[-30%] h-[70%] w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(183_156_255/0.35),transparent)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="lb-violet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B79CFF" stopOpacity="0" />
            <stop offset="0.35" stopColor="#8B5CF6" stopOpacity="0.7" />
            <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lb-ember" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFB27A" stopOpacity="0" />
            <stop offset="0.45" stopColor="#FF6A00" stopOpacity="0.75" />
            <stop offset="1" stopColor="#FF6A00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M330 -20C170 120 70 300 40 520" stroke="url(#lb-violet)" strokeWidth="12" strokeOpacity="0.12" vectorEffect="non-scaling-stroke" />
        <path d="M330 -20C170 120 70 300 40 520" stroke="url(#lb-violet)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M1460 140C1300 190 1180 300 1120 470" stroke="url(#lb-ember)" strokeWidth="14" strokeOpacity="0.12" vectorEffect="non-scaling-stroke" />
        <path d="M1460 140C1300 190 1180 300 1120 470" stroke="url(#lb-ember)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
