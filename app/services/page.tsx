import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Accessibility, ArrowUpRight, Check, Globe, PenLine, Search, Smartphone, Sparkles, SunMoon, Zap } from 'lucide-react'

const BUILD_ICONS = { smartphone: Smartphone, zap: Zap, search: Search, sparkles: Sparkles, sunmoon: SunMoon, accessibility: Accessibility, globe: Globe, pen: PenLine }
import { pageHeroes, serviceDetails, everyBuild, engagements } from '@/content/pages'
import { projectBySlug } from '@/content/projects'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { StackBand } from '@/components/home/StackBand'
import { Faq } from '@/components/home/Faq'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Personal brand sites, business websites, online stores and web apps, designed and built by JayDev Stack.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  const h = pageHeroes.services
  return (
    <>
      <PageHero kicker={h.kicker} title={h.title} accent={h.accent} text={h.text} image={h.image} crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

      <Section tone="default">
        <Container>
          <SectionHeading
            kicker="What we build"
            title={(a) => <>Four services, one {a('standard')}</>}
            text="Each service below links to real projects it produced, so you can see the result before you ask for a quote."
          />
          <div className="mt-14 space-y-6 md:mt-20 md:space-y-10">
            {serviceDetails.map((s, i) => {
              const examples = s.examples.map(projectBySlug).filter(Boolean)
              return (
                <Reveal key={s.slug}>
                  <article id={s.slug} className="grid scroll-mt-28 items-center gap-8 overflow-hidden rounded-[2rem] border hairline bg-card p-3 shadow-card md:p-4 lg:grid-cols-2 lg:gap-12">
                    <div className={cn('relative aspect-[16/11] overflow-hidden rounded-[1.5rem] bg-night', i % 2 === 1 && 'lg:order-2')}>
                      <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
                    </div>
                    <div className="px-3 pb-5 md:px-6 lg:py-6">
                      <div className="flex items-center gap-3">
                        <span aria-hidden className="h-7 w-1.5 rounded-full bg-ember" />
                        <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-[-0.03em]">{s.title}</h3>
                      </div>
                      <p className="mt-3 font-display text-lg font-semibold text-fg/80">{s.lead}</p>
                      <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                        {s.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5 text-[0.95rem]">
                            <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ember" strokeWidth={2.6} />
                            {inc}
                          </li>
                        ))}
                      </ul>
                      {examples.length > 0 && (
                        <div className="mt-7 border-t hairline pt-5">
                          <p className="text-sm text-muted">Examples</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {examples.map((p) => (
                              <Link
                                key={p!.slug}
                                href={`/work/${p!.slug}`}
                                className="group inline-flex items-center gap-1.5 rounded-full border hairline px-4 py-2 font-display text-sm font-bold transition-colors duration-500 hover:border-violet hover:bg-violet hover:text-cream"
                              >
                                {p!.title}
                                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section tone="lilac" decor="flip">
        <Container>
          <SectionHeading
            tone="lilac"
            kicker="In every build"
            title={(a) => <>Included as {a('standard', ',')} not as extras</>}
            text="Whatever you are building, these come with it."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {everyBuild.map((e) => {
              const Icon = BUILD_ICONS[e.icon as keyof typeof BUILD_ICONS] ?? Check
              return (
              <StaggerItem key={e.title}>
                <div className="group h-full rounded-3xl bg-cream/85 p-6 shadow-card transition-transform duration-500 hover:-translate-y-1">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-night text-ember transition-colors duration-500 group-hover:bg-ember group-hover:text-night">
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-night">{e.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-night/70">{e.text}</p>
                </div>
              </StaggerItem>
              )
            })}
          </Stagger>
        </Container>
      </Section>

      <Section tone="night">
        <Container>
          <SectionHeading
            tone="night"
            kicker="Ways to work together"
            title={(a) => <>Start fresh, {a('refresh')} or keep growing</>}
            text="Every project gets a written scope and quote before it starts, whichever way you begin."
          />
          <Stagger className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
            {engagements.map((e, i) => (
              <StaggerItem key={e.title}>
                <div className={cn('flex h-full flex-col rounded-[1.75rem] border p-7', i === 0 ? 'border-ember/50 bg-ember/[0.08]' : 'border-white/10 bg-night-2')}>
                  <h3 className="text-h3 text-cream">{e.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/70">{e.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-cream/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/contact">Plan your project</Button>
          </Reveal>
        </Container>
      </Section>

      <StackBand />
      <Faq />
    </>
  )
}
