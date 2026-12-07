'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'
import { Container } from './primitives'
import { Accent } from './Typography'
import { EASE } from '@/lib/motion'

type Crumb = { label: string; href?: string }

/** Inner page hero: full-background photo, centred breadcrumb, label, animated title and intro. */
export function PageHero({
  kicker,
  title,
  accent,
  text,
  image,
  crumbs,
  children,
  imagePosition = 'object-center',
}: {
  kicker: string
  title: string[]
  accent?: string
  text?: ReactNode
  image: string
  crumbs: Crumb[]
  children?: ReactNode
  imagePosition?: string
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120])
  let n = 0

  return (
    <section className="grain relative isolate flex min-h-[78svh] items-center overflow-hidden bg-night text-cream md:min-h-[80vh]">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <motion.div
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.2, ease: EASE }}
          className="absolute inset-0"
        >
          <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${imagePosition}`} />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_10_20/0.84)_0%,rgb(11_10_20/0.62)_50%,rgb(11_10_20/0.95)_100%)]" />
      <div aria-hidden className="absolute -bottom-32 left-1/2 -z-10 h-80 w-[50rem] max-w-[150vw] -translate-x-1/2 rounded-full bg-ember/25 blur-[110px]" />

      <Container className="flex flex-col items-center pb-24 pt-36 text-center md:pb-24 md:pt-44">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-sm text-cream/70 backdrop-blur-md">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-50" />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-cream">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-cream">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="kicker mt-8 text-apricot"
        >
          {kicker}
        </motion.p>

        <h1 className="mt-5 text-h1 text-balance" aria-label={title.join(' ')}>
          {title.map((line) => (
            <span key={line} className="block" aria-hidden>
              {line.split(' ').map((word) => {
                const i = n++
                const clean = word.replace(/[.,!?]/g, '')
                return (
                  <span key={word + i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={{ y: reduce ? 0 : '110%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: EASE }}
                    >
                      {accent && clean === accent ? <Accent variant="glow">{word}</Accent> : word}
                      {' '}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        {text && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-6 max-w-2xl text-lead text-cream/75 text-pretty"
          >
            {text}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-9 w-full"
          >
            {children}
          </motion.div>
        )}
      </Container>
    </section>
  )
}
