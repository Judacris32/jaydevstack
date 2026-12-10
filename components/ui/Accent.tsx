'use client'
import { useId, useRef, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

export type AccentVariant = 'marker' | 'glow' | 'band' | 'adaptive' | 'highlight'

const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * The one italic serif word in a heading, with a hand-drawn underline that draws itself in.
 * marker = light sections (violet word), glow = dark sections (ember gradient word), band = colour bands (dark word),
 * highlight = white word on an ember brush stroke that sweeps in from the left.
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

  if (variant === 'highlight') {
    return (
      <span className="whitespace-nowrap">
        <span ref={ref} className="relative mx-[0.06em] inline-block px-[0.22em]">
          <svg
            aria-hidden
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 -bottom-[0.02em] top-[0.12em] h-[calc(100%-0.08em)] w-full overflow-visible"
            style={{
              clipPath: drawn ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
              transition: reduce ? 'none' : `clip-path 0.8s ${EASE_CSS} 0.3s`,
            }}
          >
            <defs>
              <linearGradient id={`hl-${id}`} x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#FF6A00" />
                <stop offset="1" stopColor="#FF8A3D" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#hl-${id})`}
              d="M14 10 C 80 2, 190 6, 292 3 C 296 3, 299 8, 297 14 C 293 40, 296 70, 294 90 C 293 96, 288 98, 282 97 C 200 93, 100 99, 10 96 C 4 96, 1 91, 2 85 C 5 60, 3 35, 6 16 C 7 12, 10 10, 14 10 Z"
            />
            <path fill="#FF6A00" opacity="0.55" d="M284 18 l12 -9 l-4 14 Z M8 84 l-7 9 l11 -2 Z" />
          </svg>
          <span className="accent-serif relative z-10 text-white">{children}</span>
        </span>
        {after}
      </span>
    )
  }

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
