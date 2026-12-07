import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { projects, projectBySlug, GROUP_LABELS } from '@/content/projects'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { ProjectCard } from '@/components/work/ProjectCard'
import { SITE_URL } from '@/content/site'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = projectBySlug(params.slug)
  if (!p) return {}
  return {
    title: `${p.title}, ${p.kind.toLowerCase()}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, images: [{ url: p.cover }] },
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = projectBySlug(params.slug)
  if (!p) notFound()

  const i = projects.findIndex((x) => x.slug === p.slug)
  const next = projects[(i + 1) % projects.length]
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const host = p.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  const facts = [
    { label: 'For', value: p.kind },
    { label: 'Type', value: p.category },
    { label: 'Year', value: p.year },
    { label: 'Collection', value: GROUP_LABELS[p.group].title },
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    description: p.summary,
    url: `${SITE_URL}/work/${p.slug}`,
    image: `${SITE_URL}${p.cover}`,
    dateCreated: p.year,
    creator: { '@type': 'Organization', name: 'JayDev Stack', url: SITE_URL },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker={p.category}
        title={[p.title]}
        text={p.summary}
        image={p.cover}
        imagePosition={p.coverPosition ?? 'object-top'}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work', href: '/work' }, { label: p.title }]}
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={p.liveUrl} external className="w-full sm:w-auto">
            Visit the live site
          </Button>
          <Button href="/work" variant="glass" className="w-full sm:w-auto" icon={<ArrowLeft className="h-[18px] w-[18px]" />}>
            All projects
          </Button>
        </div>
      </PageHero>

      {/* Overview */}
      <Section tone="default">
        <Container>
          <SectionHeading kicker="The story" title={(a) => <>What this project {a('needed')} to do</>} />
          <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:mt-14 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <div className="space-y-5 text-[1.07rem] leading-[1.8] text-fg/85">
              {p.description.map((para, k) => (
                <Reveal key={k} delay={k * 0.06}>
                  <p className="text-pretty">{para}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <aside className="rounded-[1.75rem] border hairline bg-bg-alt p-6 md:p-7">
                <dl className="divide-hairline divide-y">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                      <dt className="text-sm text-muted">{f.label}</dt>
                      <dd className="text-right font-display font-bold">{f.value}</dd>
                    </div>
                  ))}
                  {p.stack.length > 0 && (
                    <div className="py-3">
                      <dt className="text-sm text-muted">Built with</dt>
                      <dd className="mt-3 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span key={s} className="rounded-full bg-card px-3 py-1 text-sm font-medium dark:bg-night-3">
                            {s}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 flex items-center justify-between rounded-2xl bg-night px-5 py-4 text-cream transition-colors duration-500 hover:bg-ember hover:text-night dark:bg-night-3"
                >
                  <span className="truncate font-display font-bold">{host}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Showcase */}
      <Section tone="night" decor="flip">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[60rem] -translate-x-1/2 rounded-full blur-[130px]" style={{ background: `${p.accent}40` }} />
        <Container className="relative">
          <SectionHeading tone="night" kicker="On screen" title={(a) => <>The first thing {a('visitors')} see</>} />
          <Reveal className="mx-auto mt-12 max-w-5xl md:mt-14">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-night-2 shadow-lift">
              <div className="flex h-10 items-center gap-2 border-b border-white/10 px-4">
                <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1 text-center text-xs text-cream/50">{host}</span>
              </div>
              <div className="relative aspect-[16/7]">
                <Image src={p.cover} alt={`${p.title} home page`} fill sizes="(min-width: 1024px) 1000px, 100vw" className={`object-cover ${p.coverPosition ?? 'object-top'}`} />
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Highlights */}
      <Section tone="alt">
        <Container>
          <SectionHeading tone="alt" kicker="Highlights" title={(a) => <>What makes it {a('work')}</>} />
          <Stagger className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 md:mt-14 md:gap-5">
            {p.highlights.map((h) => (
              <StaggerItem key={h}>
                <div className="flex h-full items-start gap-4 rounded-3xl border hairline bg-card p-6 shadow-card">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-night" style={{ background: p.accent }}>
                    <Check className="h-5 w-5" strokeWidth={2.6} />
                  </span>
                  <p className="pt-1.5 font-display text-[1.05rem] font-bold leading-snug tracking-[-0.01em]">{h}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* More projects */}
      <Section tone="default" decor="flip">
        <Container>
          <SectionHeading kicker="Keep exploring" title={(a) => <>More {a('work')} to click through</>} />
          <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
            <Reveal>
              <p className="mb-3 text-center text-sm text-muted md:text-left">Previous project</p>
              <ProjectCard project={prev} />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mb-3 text-center text-sm text-muted md:text-left">Next project</p>
              <ProjectCard project={next} />
            </Reveal>
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/work" className="font-display font-bold underline decoration-ember decoration-2 underline-offset-8 hover:text-ember-deep dark:hover:text-apricot">
              Back to all projects
            </Link>
          </div>
        </Container>
      </Section>
    </>
  )
}
