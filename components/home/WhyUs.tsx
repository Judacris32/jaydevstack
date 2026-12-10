import Image from 'next/image'
import { Box, Layers, ShieldCheck, Users } from 'lucide-react'
import { whyUs } from '@/content/home'
import { cn } from '@/lib/cn'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'

const ICONS = [Layers, Users, Box, ShieldCheck]
// diagonal rhythm: ember, violet / violet, ember
const TINTS = ['ember', 'violet', 'violet', 'ember'] as const

/** Photo cards: four reasons clients enjoy working with JayDev, each with an icon tile and a coloured base bar. */
export function WhyUs() {
  return (
    <Section tone="default" decor="flip">
      <Container>
        <SectionHeading
          kicker="Why clients stay"
          title={(a) => <>Good work starts with a good {a('working')} relationship</>}
          text="Clear thinking, careful execution and real collaboration, on every project whatever its size."
        />
        <Stagger className="mx-auto mt-14 grid max-w-6xl gap-5 md:mt-16 md:grid-cols-2 md:auto-rows-[300px] md:gap-6">
          {whyUs.map((w, i) => {
            const Icon = ICONS[i % ICONS.length]
            const ember = TINTS[i % TINTS.length] === 'ember'
            return (
              <StaggerItem key={w.title}>
                <article
                  className={cn(
                    'group relative isolate h-[300px] overflow-hidden rounded-[1.75rem] bg-night transition duration-500 ease-out hover:-translate-y-1.5 md:h-full',
                    ember
                      ? 'shadow-[0_22px_50px_-28px_rgb(255_106_0/0.6)] hover:shadow-[0_30px_60px_-24px_rgb(255_106_0/0.65)]'
                      : 'shadow-[0_22px_50px_-28px_rgb(124_58_237/0.6)] hover:shadow-[0_30px_60px_-24px_rgb(124_58_237/0.65)]',
                  )}
                >
                  <Image
                    src={w.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="-z-20 object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden
                    className={cn(
                      'absolute inset-0 -z-10',
                      ember
                        ? 'bg-[linear-gradient(180deg,rgb(11_10_20/0)_30%,rgb(26_14_10/0.7)_62%,rgb(20_10_8/0.96)_100%)]'
                        : 'bg-[linear-gradient(180deg,rgb(11_10_20/0)_30%,rgb(22_12_40/0.72)_62%,rgb(16_9_32/0.96)_100%)]',
                    )}
                  />
                  <div className="flex h-full items-end p-6 md:p-7">
                    <div className="flex items-center gap-4 md:gap-5">
                      <span
                        className={cn(
                          'grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white transition duration-500 ease-out group-hover:-rotate-6 group-hover:scale-105',
                          ember
                            ? 'bg-[linear-gradient(140deg,#FF6A00,#FF9E5E)] shadow-[0_10px_24px_-8px_rgb(255_106_0/0.8)]'
                            : 'bg-[linear-gradient(140deg,#7C3AED,#A27BFF)] shadow-[0_10px_24px_-8px_rgb(124_58_237/0.8)]',
                        )}
                      >
                        <Icon className="h-6 w-6" strokeWidth={2.2} />
                      </span>
                      <span aria-hidden className="h-16 w-px shrink-0 bg-white/25" />
                      <div>
                        <h3 className="font-display text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em] text-white md:text-[1.6rem]">{w.title}</h3>
                        <p className="mt-1.5 max-w-md text-[0.95rem] leading-relaxed text-white/80">{w.text}</p>
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[5px] transition-[height] duration-500 ease-out group-hover:h-[8px]',
                      ember ? 'bg-[linear-gradient(90deg,#FF6A00,#FF9E5E)]' : 'bg-[linear-gradient(90deg,#7C3AED,#A27BFF)]',
                    )}
                  />
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Container>
    </Section>
  )
}
