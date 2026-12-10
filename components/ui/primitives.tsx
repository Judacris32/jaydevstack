import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'
import { SectionDecor } from './SectionDecor'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12', className)}>{children}</div>
}

/**
 * Light tones (default, alt, lilac, apricot) follow the theme and get soft corner sweeps.
 * 'night' is the dark indigo band with glowing arcs in both themes; 'deep' is the same band but follows the theme
 * (a light version in light mode, the indigo band in dark mode).
 */
export type Tone = 'default' | 'alt' | 'deep' | 'night' | 'lilac' | 'apricot' | 'ember'

const toneClass: Record<Tone, string> = {
  default: 'bg-bg text-fg',
  alt: 'bg-bg-alt text-fg',
  deep: 'bg-bg text-fg dark:bg-[#150D2B] dark:text-cream',
  night: 'bg-[#150D2B] text-cream',
  lilac: 'bg-bg text-fg',
  apricot: 'bg-bg-alt text-fg',
  ember: 'bg-ember text-night',
}

/** Whether accent words on this tone should glow (dark) or use the marker (light). */
export const isDarkTone = (tone: Tone) => tone === 'night'

export function Section({
  tone = 'default',
  className,
  children,
  id,
  bleed = false,
  decor = 'auto',
}: {
  tone?: Tone
  className?: string
  children: ReactNode
  id?: string
  bleed?: boolean
  /** Background decoration: 'auto' (default), 'flip' to mirror it, or 'none'. */
  decor?: 'auto' | 'flip' | 'none'
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn('relative isolate overflow-clip', toneClass[tone], !bleed && 'py-20 md:py-28 lg:py-32', className)}
    >
      {decor !== 'none' && <SectionDecor tone={tone} flip={decor === 'flip'} />}
      {children}
    </section>
  )
}
