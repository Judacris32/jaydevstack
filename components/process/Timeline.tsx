'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { processSteps } from '@/content/pages'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/cn'

const LEADS = ['First', 'Next', 'Then', 'Finally']

/** Vertical timeline that draws itself as you scroll, with alternating step cards. */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 28 })

  return (
    <div ref={ref} className="relative mx-auto mt-14 max-w-5xl md:mt-20">
      <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-fg/10 md:left-1/2 md:-translate-x-1/2">
        <motion.div style={{ scaleY: draw }} className="h-full w-full origin-top bg-[linear-gradient(180deg,#FF6A00,#FF9E5E,#C9B6FF,#7C3AED)]" />
      </div>
      <ol className="space-y-12 md:space-y-20">
        {processSteps.map((s, i) => {
          const right = i % 2 === 1
          return (
            <li key={s.title} className="relative grid gap-6 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
              <span aria-hidden className="absolute left-[11px] top-2 z-10 h-[18px] w-[18px] rounded-full border-4 border-bg bg-ember ring-4 ring-ember/25 md:left-1/2 md:-translate-x-1/2" />
              <Reveal className={cn(right ? 'md:order-2 md:pl-4' : 'md:pr-4 md:text-right')}>
                <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ember-deep dark:text-apricot">{LEADS[i]}</p>
                <h3 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.035em]">{s.title}</h3>
                <p className="mt-1 font-display text-lg font-semibold text-fg/75">{s.lead}</p>
                <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                <ul className={cn('mt-5 flex flex-wrap gap-2', !right && 'md:justify-end')}>
                  {s.youGet.map((g) => (
                    <li key={g} className="inline-flex items-center gap-1.5 rounded-full bg-bg-alt px-3.5 py-1.5 text-sm font-medium dark:bg-night-3">
                      <Check className="h-3.5 w-3.5 text-ember" strokeWidth={3} />
                      {g}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08} className={cn(right && 'md:order-1')}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-night shadow-card">
                  <Image src={s.image} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
