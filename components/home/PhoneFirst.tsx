'use client'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Hand, Search, Smartphone, Zap } from 'lucide-react'
import { phoneFirst } from '@/content/home'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Reveal } from '@/components/motion/Reveal'
import { LogoWatermark } from '@/components/ui/LogoWatermark'

const ICONS = { zap: Zap, hand: Hand, smartphone: Smartphone, search: Search }

function Point({ title, text, icon }: { title: string; text: string; icon: keyof typeof ICONS }) {
  const Icon = ICONS[icon]
  return (
    <div className="rounded-3xl bg-cream/80 p-6 shadow-card backdrop-blur-sm">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-night text-ember">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-night">{title}</h3>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-night/70">{text}</p>
    </div>
  )
}

/** Lilac band: why every build is designed on a phone first, with a live phone preview. */
export function PhoneFirst() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60])
  const [a, b, c, d] = phoneFirst.points

  return (
    <Section tone="lilac">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-white/60 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet/10 blur-[110px]" />
      <LogoWatermark className="-right-28 top-16 w-[420px] rotate-[-8deg] opacity-[0.06] md:-right-20 md:top-24 md:w-[640px]" />
      <Container className="relative">
        <SectionHeading
          tone="lilac"
          kicker="Made for phones first"
          title={(acc) => <>Feels like an {acc('app')} in your hand</>}
          text="Most visitors arrive on a phone, often from a WhatsApp, Instagram or LinkedIn link. So every site is designed on a small screen first, then scaled up."
        />

        <div ref={ref} className="mt-14 grid items-center gap-5 md:mt-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <div className="order-2 grid gap-5 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
            <Reveal><Point {...a} icon={a.icon as keyof typeof ICONS} /></Reveal>
            <Reveal delay={0.08}><Point {...b} icon={b.icon as keyof typeof ICONS} /></Reveal>
          </div>

          <motion.div style={{ y }} className="order-1 mx-auto mb-16 lg:order-2 lg:mb-0">
            <div className="relative w-[260px] rounded-[2.75rem] border-[10px] border-night bg-night shadow-lift sm:w-[290px]">
              <div aria-hidden className="absolute left-1/2 top-2 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-night" />
              <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem] bg-night">
                <Image src="/images/photos/jaydev-mobile.webp" alt="This website on a phone" fill sizes="290px" className="object-cover object-top" />
              </div>
            </div>
          </motion.div>

          <div className="order-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={0.12}><Point {...c} icon={c.icon as keyof typeof ICONS} /></Reveal>
            <Reveal delay={0.18}><Point {...d} icon={d.icon as keyof typeof ICONS} /></Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
