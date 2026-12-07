import type { Metadata } from 'next'
import Image from 'next/image'
import { about, pageHeroes } from '@/content/pages'
import { projects } from '@/content/projects'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading, Accent } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { WhyUs } from '@/components/home/WhyUs'

export const metadata: Metadata = {
  title: 'About',
  description: 'JayDev Stack designs and builds premium websites, online stores and web apps, with close collaboration and work that holds up.',
  alternates: { canonical: '/about' },
}

const industries = Array.from(new Set(projects.filter((p) => p.group === 'client').map((p) => p.category)))

export default function AboutPage() {
  const h = pageHeroes.about
  return (
    <>
      <PageHero kicker={h.kicker} title={h.title} accent={h.accent} text={h.text} image={h.image} crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <Section tone="default">
        <Container>
          <SectionHeading kicker="The story" title={(a) => <>A more {a('direct')} way to build for the web</>} />
          <div className="mx-auto mt-12 grid max-w-6xl items-center gap-10 md:mt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="relative mx-auto max-w-md">
                <div aria-hidden className="absolute -inset-3 rotate-[-3deg] rounded-[2rem] bg-lilac" />
                <div aria-hidden className="absolute -inset-3 rotate-[2deg] rounded-[2rem] bg-apricot/70" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-night shadow-lift">
                  <Image src={about.photo} alt="The founder of JayDev Stack" fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.25] tracking-[-0.025em]">
                  &ldquo;The people making the decisions should stay close to the people doing the <Accent after={'.\u201d'}>work</Accent>
                </blockquote>
              </Reveal>
              <div className="mt-7 space-y-4 text-[1.05rem] leading-[1.8] text-fg/80">
                {about.story.map((p, i) => (
                  <Reveal key={i} delay={0.05 * i}>
                    <p className="text-pretty">{p}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {industries.map((c) => (
                    <li key={c} className="rounded-full bg-bg-alt px-4 py-1.5 text-sm font-medium dark:bg-night-3">
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="alt" decor="flip">
        <Container>
          <SectionHeading
            tone="alt"
            kicker="What we care about"
            title={(a) => <>Four things that never get {a('skipped')}</>}
            text="The standards behind every project we take on, from the first call to launch day."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <StaggerItem key={v.title}>
                <div
                  className="h-full rounded-[1.75rem] p-7 text-night shadow-card"
                  style={{ background: ['#FF9E5E', '#C9B6FF', '#FFE1CC', '#FF6A00'][i] }}
                >
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.025em]">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-night/80">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/process" variant="night">
              See how a project runs
            </Button>
          </Reveal>
        </Container>
      </Section>

      <WhyUs />
    </>
  )
}
