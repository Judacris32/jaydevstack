'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui/primitives'
import { DarkBand } from '@/components/ui/SectionDecor'
import { EASE } from '@/lib/motion'

type Crumb = { label: string; href?: string }

/**
 * Case-study hero: clean indigo band (tinted with the project's accent) for the title,
 * and the site's screenshot presented in a browser window below it, rather than behind the text.
 */
export function ProjectHero({
  kicker,
  title,
  text,
  image,
  imagePosition = 'object-top',
  accent,
  host,
  crumbs,
  children,
}: {
  kicker: string
  title: string
  text: string
  image: string
  imagePosition?: string
  accent: string
  host: string
  crumbs: Crumb[]
  children?: ReactNode
}) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const lift = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -60])
  const tilt = useTransform(scrollY, [0, 500], [reduce ? 0 : 10, 0])

  return (
    <section className="relative isolate overflow-hidden bg-[#150D2B] text-cream">
      <DarkBand />
      {/* project accent glow behind the browser window */}
      <div aria-hidden className="absolute left-1/2 top-[55%] -z-10 h-[36rem] w-[70rem] max-w-[160vw] -translate-x-1/2 rounded-full opacity-60 blur-[140px]" style={{ background: accent }} />

      <Container className="flex flex-col items-center pt-36 text-center md:pt-44">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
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

        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: EASE }} className="kicker mt-8 text-[#FF8A3D]">
          {kicker}
        </motion.p>

        <h1 className="mt-5 max-w-5xl text-h1 text-balance">
          <motion.span className="block" initial={{ opacity: 0, y: reduce ? 0 : 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}>
            {title}
          </motion.span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: EASE }} className="mt-6 max-w-2xl text-lead text-cream/75 text-pretty">
          {text}
        </motion.p>

        {children && (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: EASE }} className="mt-9 w-full">
            {children}
          </motion.div>
        )}

        {/* the site itself, in a browser window that settles flat as you scroll */}
        <div className="mt-14 w-full max-w-5xl [perspective:1600px] md:mt-16">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            style={{ y: lift, rotateX: tilt }}
            className="origin-bottom"
          >
            <div className="overflow-hidden rounded-t-[1.5rem] border border-b-0 border-white/15 bg-night-2 shadow-[0_-20px_80px_-20px_rgb(0_0_0/0.6)] md:rounded-t-[1.75rem]">
              <div className="flex h-10 items-center gap-2 border-b border-white/10 px-4 md:h-11">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1 text-center text-xs text-cream/55">{host}</span>
              </div>
              <div className="relative aspect-[16/8] bg-night">
                <Image src={image} alt={`${title} home page`} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className={`object-cover ${imagePosition}`} />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
