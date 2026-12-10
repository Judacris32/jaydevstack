'use client'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Layers, MessageSquareMore, PenLine, Rocket } from 'lucide-react'
import { process } from '@/content/home'
import { cn } from '@/lib/cn'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal'

const ICONS = [MessageSquareMore, PenLine, Layers, Rocket]
const num = (i: number) => String(i + 1).padStart(2, '0')

/** Warm canvas with two soft sweeping curves; the same shapes glow faintly on the dark theme. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#FFF8F2] dark:bg-[#0E0A17]">
      <svg className="absolute -right-[8%] -top-[12%] h-[85%] w-[55%] min-w-[420px]" viewBox="0 0 600 600" fill="none" preserveAspectRatio="xMaxYMin meet">
        <defs>
          <linearGradient id="pr-sweep-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFB27A" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FF6A00" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path d="M600 0H330C300 120 360 240 470 320C540 372 580 440 600 520Z" fill="url(#pr-sweep-a)" className="opacity-70 dark:opacity-[0.14]" />
        <path d="M600 40C470 90 420 210 480 320C520 395 575 430 600 470" stroke="#FF9E5E" strokeOpacity="0.45" strokeWidth="2" className="dark:opacity-60" />
      </svg>
      <svg className="absolute -left-[10%] top-[30%] h-[80%] w-[45%] min-w-[360px]" viewBox="0 0 500 600" fill="none" preserveAspectRatio="xMinYMid meet">
        <defs>
          <linearGradient id="pr-sweep-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFD7BA" stopOpacity="0.7" />
            <stop offset="1" stopColor="#FF9E5E" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M0 60C160 80 260 200 250 330C242 450 150 540 0 590Z" fill="url(#pr-sweep-b)" className="opacity-60 dark:opacity-[0.07]" />
      </svg>
      <div className="absolute left-1/2 top-0 h-[60%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.8),transparent)] dark:bg-[radial-gradient(closest-side,rgb(124_58_237/0.18),transparent)]" />
    </div>
  )
}

function StepCard({ i, step, onHover }: { i: number; step: (typeof process)[number]; onHover: (i: number | null) => void }) {
  const Icon = ICONS[i]
  return (
    <article
      onMouseEnter={() => onHover(i)}
      onMouseLeave={() => onHover(null)}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card shadow-[0_1px_2px_rgb(11_10_20/0.05),0_18px_40px_-20px_rgb(120_50_0/0.25)] ring-1 ring-fg/[0.06] transition duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_60px_-24px_rgb(255_106_0/0.5)] dark:bg-night-2 dark:ring-white/[0.08]"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={step.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, 80vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(11_10_20/0.25))]" />
        {/* number on the photo for phones, where the timeline is hidden */}
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border-2 border-ember bg-card font-display text-sm font-extrabold text-ember shadow-card lg:hidden dark:bg-night-2">
          {num(i)}
        </span>
      </div>

      <div className="relative -mt-6 flex flex-1 flex-col rounded-t-[1.5rem] bg-card px-6 pb-9 pt-6 dark:bg-night-2">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ember/10 text-ember transition duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-ember group-hover:text-white dark:bg-ember/15">
          <Icon className="h-[22px] w-[22px]" strokeWidth={2.2} />
        </span>
        <h3 className="mt-4 font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.035em] transition-colors duration-500 group-hover:text-ember-deep dark:group-hover:text-apricot">
          {step.title}
        </h3>
        <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{step.text}</p>
      </div>

      {/* ember base bar: thickens and picks up a violet sweep on hover */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[6px] bg-ember transition-[height] duration-500 ease-out group-hover:h-[9px]">
        <span className="absolute inset-0 bg-[linear-gradient(90deg,#FF6A00,#FFB27A,#7C3AED)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </span>
    </article>
  )
}

/** The four steps of a project: numbered timeline, photo cards, ember accents. Works in light and dark themes. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 65%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 30 })
  const clip = useTransform(draw, (v) => `inset(0 ${100 - Math.min(1, v) * 100}% 0 0)`)

  return (
    <Section tone="default" decor="none">
      <Backdrop />
      <Container className="relative">
        <SectionHeading
          kicker="How a project runs"
          accent="highlight"
          title={(a) => <>Four steps, and no {a('black box')} in between</>}
          text={
            <>
              Every project moves through the same <strong className="font-semibold text-fg">four steps</strong> in the same order, so you
              always know <strong className="font-semibold text-fg">where things stand.</strong>
            </>
          }
        />

        <div ref={ref} className="relative mt-14 md:mt-16">
          {/* numbered timeline, one circle centred above each card */}
          <div aria-hidden className="relative mb-8 hidden lg:block">
            <div className="absolute left-[12.5%] right-[12.5%] top-1/2 -translate-y-1/2">
              <div className="border-t-2 border-dashed border-ember/20" />
              <motion.div style={{ clipPath: clip }} className="absolute inset-x-0 top-0 border-t-2 border-dashed border-ember/70" />
            </div>
            <div className="relative grid grid-cols-4 gap-6">
              {process.map((step, i) => (
                <motion.span
                  key={step.title}
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-10% 0px' }}
                  transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 260, damping: 18 }}
                  className={cn(
                    'mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-ember font-display text-lg font-extrabold transition-colors duration-300',
                    active === i ? 'bg-ember text-white shadow-glow' : 'bg-card text-ember dark:bg-night-2',
                  )}
                >
                  {num(i)}
                </motion.span>
              ))}
            </div>
          </div>

          <Stagger className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-6 pt-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
            {process.map((step, i) => (
              <StaggerItem key={step.title} className="w-[80vw] max-w-[330px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                <StepCard i={i} step={step} onHover={setActive} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button href="/process" variant="night">
            How we work, in detail
          </Button>
        </Reveal>
      </Container>
    </Section>
  )
}
