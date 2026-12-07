import type { Metadata } from 'next'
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

      <Section tone="apricot" decor="flip">
        <Container>
          <SectionHeading
            tone="apricot"
            kicker="Your part"
            title={(a) => <>What helps us move {a('faster')}</>}
            text="You don't need everything ready on day one. These four things make the biggest difference."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
            {fromYou.map((f) => (
              <StaggerItem key={f.title}>
                <div className="h-full overflow-hidden rounded-3xl bg-cream p-6 shadow-card">
                  {f.image ? (
                    <div className="relative -mx-6 -mt-6 mb-5 aspect-[4/3] bg-night">
                      <Image src={f.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <span aria-hidden className="block h-1.5 w-10 rounded-full bg-ember" />
                  )}
                  <h3 className={f.image ? 'font-display text-lg font-bold tracking-[-0.02em] text-night' : 'mt-5 font-display text-lg font-bold tracking-[-0.02em] text-night'}>{f.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-night/70">{f.text}</p>
                </div>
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
