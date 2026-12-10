import type { Metadata } from 'next'
import { cn } from '@/lib/cn'
import { pageHeroes, fromYou, glossary } from '@/content/pages'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Timeline } from '@/components/process/Timeline'
import { GlossaryArt } from '@/components/process/GlossaryArt'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Process',
  description: 'How a JayDev Stack project runs: talk, design, build and launch, with preview links along the way.',
  alternates: { canonical: '/process' },
}

export default function ProcessPage() {
  const h = pageHeroes.process
  return (
    <>
      <PageHero kicker={h.kicker} title={h.title} accent={h.accent} text={h.text} image={h.image} crumbs={[{ label: 'Home', href: '/' }, { label: 'Process' }]} />

      <Section tone="default">
        <Container>
          <SectionHeading
            kicker="Step by step"
            title={(a) => <>Four steps, always in the same {a('order')}</>}
            text="No black box. Here is what happens at each step and what you walk away with."
          />
          <Timeline />
        </Container>
      </Section>

      <Section tone="alt" decor="flip">
        <Container>
          <SectionHeading
            tone="alt"
            kicker="Your part"
            title={(a) => <>What helps us move {a('faster')}</>}
            text="You don't need everything ready on day one. These four things make the biggest difference."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {fromYou.map((f, i) => (
              <StaggerItem key={f.title}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-fg/[0.06] shadow-[0_18px_40px_-24px_rgb(120_50_0/0.3)] transition duration-500 ease-out hover:-translate-y-1.5 dark:bg-night-2 dark:ring-white/10">
                  {f.image && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-night">
                      <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                    </div>
                  )}
                  <div className="relative -mt-5 flex flex-1 flex-col rounded-t-[1.4rem] bg-card px-6 pb-9 pt-6 dark:bg-night-2">
                    <h3 className="font-display text-[1.2rem] font-extrabold tracking-[-0.025em]">{f.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{f.text}</p>
                  </div>
                  <span aria-hidden className={cn('absolute inset-x-0 bottom-0 h-[6px] transition-[height] duration-500 group-hover:h-[9px]', i % 2 ? 'bg-[linear-gradient(90deg,#7C3AED,#A27BFF)]' : 'bg-[linear-gradient(90deg,#FF6A00,#FF9E5E)]')} />
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="night">
        <Container>
          <SectionHeading
            tone="night"
            kicker="Words you might hear"
            title={(a) => <>Web talk, in {a('plain')} English</>}
            text="A short glossary, so nothing in a call or a proposal sounds like a foreign language."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {glossary.map((g) => (
              <StaggerItem key={g.term}>
                <div className="h-full rounded-3xl border border-white/10 bg-night-2 p-4 pb-6 transition-colors duration-500 hover:border-ember/50">
                  <GlossaryArt kind={g.art} />
                  <h3 className="px-2 font-display text-lg font-bold text-apricot">{g.term}</h3>
                  <p className="mt-2 px-2 text-[0.95rem] leading-relaxed text-cream/70">{g.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>
    </>
  )
}
