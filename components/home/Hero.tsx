'use client'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import heroImg from '@/public/images/photos/hero-dark.webp'
import { hero } from '@/content/home'
import { Container } from '@/components/ui/primitives'
import { Accent } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { EASE } from '@/lib/motion'

/** Full-background hero with centred content, split-word title and slow parallax. */
export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 180])
  const fade = useTransform(scrollY, [0, 600], [1, reduce ? 1 : 0.25])
  const lift = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -50])
  let wordIndex = 0

  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-night text-cream">
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-20">
        <motion.div
          initial={{ scale: reduce ? 1 : 1.14 }}
          animate={{ scale: 1.03 }}
          transition={{ duration: 2.6, ease: EASE }}
          className="absolute inset-0"
        >
          <Image src={heroImg} alt="" fill priority placeholder="blur" sizes="100vw" className="object-cover object-center" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_10_20/0.8)_0%,rgb(11_10_20/0.52)_45%,rgb(11_10_20/0.93)_100%)]" />
      <div aria-hidden className="absolute -bottom-24 left-1/2 -z-10 h-[26rem] w-[60rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-ember/30 blur-[110px]" />
      <div aria-hidden className="absolute -top-32 right-[-10rem] -z-10 h-[24rem] w-[24rem] rounded-full bg-violet/30 blur-[110px]" />

      <motion.div style={{ opacity: fade, y: lift }} className="w-full">
        <Container className="flex flex-col items-center pb-40 pt-32 text-center md:pb-28 md:pt-40">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm text-cream/85 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {hero.status}
          </motion.p>

          <h1 className="mt-8 text-hero" aria-label={hero.title.join(' ')}>
            {hero.title.map((line) => (
              <span key={line} className="block" aria-hidden>
                {line.split(' ').map((word) => {
                  const i = wordIndex++
                  return (
                    <span key={word + i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                      <motion.span
                        className="inline-block"
                        initial={{ y: reduce ? 0 : '110%' }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1.05, delay: 0.25 + i * 0.07, ease: EASE }}
                      >
                        {word === hero.accentWord ? <Accent variant="glow">{word}</Accent> : word}
                        {' '}
                      </motion.span>
                    </span>
                  )
                })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            className="mt-7 max-w-[38rem] text-lead text-cream/75 text-pretty"
          >
            {hero.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
            className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button href={hero.primary.href} className="w-full sm:w-auto">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="glass" className="w-full sm:w-auto">
              {hero.secondary.label}
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.25 }}
            className="mt-10 text-sm text-cream/55"
          >
            Built for Business. Delivering Globally.
          </motion.p>
        </Container>
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-11 w-7 justify-center rounded-full border border-white/25 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-cream"
          />
        </div>
      </motion.div>
    </section>
  )
}
