import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'
import type { Tone } from './primitives'
import { Reveal } from '@/components/motion/Reveal'
import { Accent, type AccentVariant } from './Accent'

export { Accent, type AccentVariant } from './Accent'

export const accentFor = (tone: Tone): AccentVariant =>
  tone === 'night' ? 'glow' : tone === 'deep' ? 'adaptive' : tone === 'default' || tone === 'alt' ? 'marker' : 'band'

/** Centred section heading: kicker, display title with one accent word, supporting text. */
export function SectionHeading({
  kicker,
  title,
  text,
  tone = 'default',
  accent,
  className,
  children,
}: {
  kicker: string
  title: (accent: (word: ReactNode, after?: string) => ReactNode) => ReactNode
  text?: ReactNode
  tone?: Tone
  /** Overrides the accent style that the tone would pick. */
  accent?: AccentVariant
  className?: string
  children?: ReactNode
}) {
  const variant = accent ?? accentFor(tone)
  const kickerColour =
    tone === 'night' ? 'text-apricot' : tone === 'default' || tone === 'alt' || tone === 'deep' ? 'text-ember-deep dark:text-apricot' : 'text-night/80'
  const textColour = tone === 'night' ? 'text-cream/70' : tone === 'default' || tone === 'alt' || tone === 'deep' ? 'text-muted' : 'text-night/75'
  return (
    <div className={cn('mx-auto flex max-w-3xl flex-col items-center text-center', className)}>
      <Reveal>
        <p className={cn('kicker', kickerColour)}>{kicker}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-h2 text-balance">{title((w, after) => <Accent variant={variant} after={after}>{w}</Accent>)}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.12}>
          <p className={cn('mt-5 max-w-2xl text-lead text-pretty', textColour)}>{text}</p>
        </Reveal>
      )}
      {children}
    </div>
  )
}
