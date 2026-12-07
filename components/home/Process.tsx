'use client'
import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { process } from '@/content/home'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal'

const LEADS = ['First', 'Next', 'Then', 'Finally']

/** Dark band: the four steps of a project with a line that draws as you scroll. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 30 })

  return (
    <Section tone="night" decor="flip">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" />
      <Container className="relative">
        <SectionHeading
          tone="night"
          kicker="How a project runs"
          title={(a) => <>Four steps, and no {a('black box')} in between</>}
          text="Every project moves through the same four steps in the same order, so you always know where things stand."
        />

        <div ref={ref} className="relative mt-14 md:mt-20">
          <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/10 lg:block">
            <motion.div style={{ scaleX: draw }} className="h-full origin-left bg-[linear-gradient(90deg,#FF6A00,#FF9E5E,#C9B6FF)]" />
          </div>
          <Stagger className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
            {process.map((step, i) => (
              <StaggerItem key={step.title} className="w-[78vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <div className="relative">
                  <span aria-hidden className="relative z-10 mb-6 hidden h-[15px] w-[15px] rounded-full border-[3px] border-night bg-ember ring-4 ring-ember/25 lg:block" />
                  <article className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-night-2">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={step.image} alt="" fill sizes="(min-width: 1024px) 25vw, 78vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                    </div>
                    <div className="p-6">
                      <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-apricot">{LEADS[i]}</p>
                      <h3 className="mt-2 text-h3 text-cream">{step.title}</h3>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-cream/65">{step.text}</p>
                    </div>
                  </article>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Button href="/process" variant="cream">
            How we work, in detail
          </Button>
        </Reveal>
      </Container>
    </Section>
  )
}
