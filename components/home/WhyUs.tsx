import Image from 'next/image'
import { whyUs } from '@/content/home'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'

/** Photo grid: four reasons clients enjoy working with JayDev. */
export function WhyUs() {
  return (
    <Section tone="default" decor="flip">
      <Container>
        <SectionHeading
          kicker="Why clients stay"
          title={(a) => <>Good work starts with a good {a('working')} relationship</>}
          text="Clear thinking, careful execution and real collaboration, on every project whatever its size."
        />
        <Stagger className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 md:auto-rows-[340px] md:gap-6">
          {whyUs.map((w) => (
            <StaggerItem key={w.title}>
              <article className="group relative isolate h-[300px] overflow-hidden rounded-[1.75rem] bg-night md:h-full">
                <Image
                  src={w.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="-z-20 object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
                <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_10_20/0)_25%,rgb(11_10_20/0.6)_58%,rgb(11_10_20/0.95)_100%)]" />
                <div className="flex h-full flex-col justify-end p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="h-6 w-1.5 rounded-full bg-ember" />
                    <h3 className="text-h3 text-cream">{w.title}</h3>
                  </div>
                  <p className="mt-2 max-w-md text-[0.97rem] leading-relaxed text-cream/75">{w.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
