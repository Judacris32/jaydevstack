'use client'
import { useId, useRef, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

export type AccentVariant = 'marker' | 'glow' | 'band' | 'adaptive'

const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * The one italic serif word in a heading, with a hand-drawn underline that draws itself in.
 * marker = light sections (violet word), glow = dark sections (ember gradient word), band = colour bands (dark word).
 */
export function Accent({
  children,
  variant = 'marker',
  after,
}: {
  children: ReactNode
  variant?: AccentVariant
  /** Punctuation that follows the word, kept on the same line (outside the underline). */
  after?: string
}) {
  const id = useId().replace(/:/g, '')
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const drawn = inView || reduce
  const stroke = variant === 'band' ? ['#0B0A14', '#3B1F6B'] : ['#FF6A00', '#FFB27A']
  const line = (delay: number, duration: number) => ({
    strokeDasharray: 1,
    strokeDashoffset: drawn ? 0 : 1,
    transition: reduce ? 'none' : `stroke-dashoffset ${duration}s ${EASE_CSS} ${delay}s`,
  })

  return (
    <span className="whitespace-nowrap">
    <span ref={ref} className="relative inline-block">
      <span
        className={cn(
          'accent-serif relative z-10',
          variant === 'marker' && 'text-[rgb(var(--accent))]',
          variant === 'glow' && 'accent-glow',
          variant === 'band' && 'text-night',
          variant === 'adaptive' && 'text-[rgb(var(--accent))] dark:accent-glow',
        )}
      >
        {children}
      </span>
      <svg
        aria-hidden
        viewBox="0 0 200 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.06em] left-[-2%] h-[0.32em] w-[104%] overflow-visible"
      >
        <defs>
          <linearGradient id={`acc-${id}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={stroke[0]} />
            <stop offset="1" stopColor={stroke[1]} />
          </linearGradient>
        </defs>
        <path
          d="M4 15 C 46 7, 104 4, 196 9"
          pathLength={1}
          fill="none"
          stroke={`url(#acc-${id})`}
          strokeWidth="5"
          strokeLinecap="round"
          style={line(0.35, 0.9)}
        />
        <path
          d="M22 21 C 70 15, 122 14, 168 17"
          pathLength={1}
          fill="none"
          stroke={`url(#acc-${id})`}
          strokeWidth="3"
          strokeLinecap="round"
          style={line(0.7, 0.8)}
        />
      </svg>
    </span>
    {after}
    </span>
  )
}
