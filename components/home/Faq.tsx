'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '@/content/home'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'

/** Common questions, one open at a time. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section tone="default">
      <Container>
        <SectionHeading
          kicker="Good questions"
          title={(a) => <>Things people ask {a('before')} we start</>}
          text="Straight answers to the questions that come up on almost every first call."
        />
        <ul className="mx-auto mt-12 max-w-3xl space-y-3 md:mt-14">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04}>
                <div className={cn('rounded-3xl border transition-colors duration-500', isOpen ? 'border-ember/40 bg-card shadow-card' : 'hairline bg-bg-alt')}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[1.05rem] font-bold tracking-[-0.015em] md:px-7 md:py-6 md:text-lg"
                    >
                      {f.q}
                      <span
                        className={cn(
                          'grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500',
                          isOpen ? 'rotate-45 bg-ember text-night' : 'bg-fg/[0.06]',
                        )}
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.6} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 leading-relaxed text-muted md:px-7">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
