'use client'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { ReactNode, MouseEventHandler } from 'react'

type Variant = 'ember' | 'night' | 'cream' | 'glass' | 'outline'

const styles: Record<Variant, { base: string; badge: string }> = {
  ember: {
    base: 'bg-ember text-night shadow-glow hover:bg-violet hover:text-cream',
    badge: 'bg-night text-cream group-hover:bg-cream group-hover:text-night',
  },
  night: {
    base: 'bg-night text-cream hover:bg-ember hover:text-night dark:bg-cream dark:text-night dark:hover:bg-violet dark:hover:text-cream',
    badge: 'bg-ember text-night group-hover:bg-night group-hover:text-cream',
  },
  cream: {
    base: 'bg-cream text-night hover:bg-violet hover:text-cream',
    badge: 'bg-ember text-night group-hover:bg-cream group-hover:text-night',
  },
  glass: {
    base: 'border border-white/20 bg-white/10 text-white backdrop-blur-md hover:border-cream hover:bg-cream hover:text-night',
    badge: 'bg-white text-night group-hover:bg-ember',
  },
  outline: {
    base: 'border border-fg/20 text-fg hover:bg-fg hover:text-bg',
    badge: 'bg-ember text-night',
  },
}

type Props = {
  children: ReactNode
  variant?: Variant
  href?: string
  external?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  className?: string
  icon?: ReactNode
  size?: 'md' | 'lg'
  type?: 'button' | 'submit'
  ariaLabel?: string
}

/** Pill button with a round arrow badge that turns on hover. */
export function Button({ children, variant = 'ember', href, external, onClick, className, icon, size = 'lg', type = 'button', ariaLabel }: Props) {
  const s = styles[variant]
  const cls = cn(
    'group inline-flex items-center justify-between gap-3 rounded-full font-display font-bold tracking-[-0.01em] transition-colors duration-500 ease-out',
    size === 'lg' ? 'h-14 pl-6 pr-2 text-[0.98rem]' : 'h-11 pl-5 pr-1.5 text-[0.9rem]',
    s.base,
    className,
  )
  const inner = (
    <>
      <span>{children}</span>
      <span
        className={cn(
          'grid shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-500 ease-out group-hover:rotate-45',
          size === 'lg' ? 'h-10 w-10' : 'h-8 w-8',
          s.badge,
        )}
      >
        {icon ?? <ArrowUpRight className={size === 'lg' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} strokeWidth={2.4} />}
      </span>
    </>
  )
  if (href && external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    )
  if (href)
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    )
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  )
}
