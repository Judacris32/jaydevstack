import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

export type CardTint = 'ember' | 'violet'

const TINT = {
  ember: {
    card: 'bg-[linear-gradient(180deg,#FFF7F1_0%,#FFEBDD_100%)] ring-[#FFD9BF] shadow-[0_22px_48px_-30px_rgb(255_106_0/0.55)] hover:shadow-[0_30px_60px_-26px_rgb(255_106_0/0.6)] dark:bg-[linear-gradient(180deg,rgb(255_106_0/0.12)_0%,rgb(24_21_36)_55%)]',
    tile: 'bg-[#FFDDC6] text-ember group-hover:bg-ember group-hover:text-white dark:bg-ember/15 dark:text-apricot',
    bar: 'bg-[linear-gradient(90deg,#FF6A00,#FF9E5E)]',
  },
  violet: {
    card: 'bg-[linear-gradient(180deg,#FBF8FF_0%,#EFE7FF_100%)] ring-[#DED0FF] shadow-[0_22px_48px_-30px_rgb(124_58_237/0.5)] hover:shadow-[0_30px_60px_-26px_rgb(124_58_237/0.55)] dark:bg-[linear-gradient(180deg,rgb(124_58_237/0.16)_0%,rgb(24_21_36)_55%)]',
    tile: 'bg-[#E6DBFF] text-violet group-hover:bg-violet group-hover:text-white dark:bg-violet/25 dark:text-lilac',
    bar: 'bg-[linear-gradient(90deg,#7C3AED,#A27BFF)]',
  },
}

/** Tinted card with an icon tile and a coloured base bar. Alternate tints across a row for rhythm. */
export function ToneCard({
  tint,
  icon: Icon,
  title,
  children,
  size = 'md',
  className,
}: {
  tint: CardTint
  icon: LucideIcon
  title: ReactNode
  children: ReactNode
  size?: 'sm' | 'md'
  className?: string
}) {
  const t = TINT[tint]
  return (
    <article
      className={cn(
        'group relative h-full overflow-hidden rounded-[1.75rem] ring-1 transition duration-500 ease-out hover:-translate-y-1.5 dark:ring-white/10',
        t.card,
        size === 'md' ? 'p-7 pb-10' : 'p-6 pb-8',
        className,
      )}
    >
      <span
        className={cn(
          'grid place-items-center rounded-2xl transition duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105',
          t.tile,
          size === 'md' ? 'h-14 w-14' : 'h-12 w-12',
        )}
      >
        <Icon className={size === 'md' ? 'h-6 w-6' : 'h-5 w-5'} strokeWidth={2.2} />
      </span>
      <h3 className={cn('font-display font-extrabold leading-[1.15] tracking-[-0.03em] text-fg', size === 'md' ? 'mt-5 text-[1.45rem]' : 'mt-4 text-[1.15rem]')}>
        {title}
      </h3>
      <p className={cn('leading-relaxed text-fg/70', size === 'md' ? 'mt-3 text-[0.98rem]' : 'mt-2 text-[0.93rem]')}>{children}</p>
      <span aria-hidden className={cn('absolute inset-x-0 bottom-0 h-[6px] transition-[height] duration-500 ease-out group-hover:h-[9px]', t.bar)} />
    </article>
  )
}

export const alternate = (i: number): CardTint => (i % 2 === 0 ? 'ember' : 'violet')
