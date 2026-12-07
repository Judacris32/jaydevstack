'use client'
import { useRef, useState } from 'react'
import { featuredProjects } from '@/content/projects'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Stagger, StaggerItem, Reveal } from '@/components/motion/Reveal'
import { ProjectCard } from '@/components/work/ProjectCard'
import { cn } from '@/lib/cn'

/** Featured projects: an even grid on desktop, a swipeable row on phones. All cards share one size. */
export function SelectedWork() {
  const scroller = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    if (!card) return
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 16)))
  }

  return (
    <Section tone="default">
      <Container>
        <SectionHeading
          kicker="Selected work"
          title={(a) => <>Real sites, live and {a('working')} for real people</>}
          text="A few recent launches. Open any project for the story behind it, or visit the live site and click around."
        />
      </Container>

      {/* Phones: swipe row */}
      <div className="mt-12 md:hidden">
        <div
          ref={scroller}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4"
        >
          {featuredProjects.map((p, i) => (
            <div key={p.slug} className="w-[86vw] max-w-[380px] shrink-0 snap-start">
              <ProjectCard project={p} priority={i === 0} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5" aria-hidden>
          {featuredProjects.map((p, i) => (
            <span
              key={p.slug}
              className={cn('h-1.5 rounded-full transition-all duration-500', i === active ? 'w-6 bg-ember' : 'w-1.5 bg-fg/20')}
            />
          ))}
        </div>
      </div>

      {/* Tablet and desktop: bento grid */}
      <Container className="hidden md:block">
        <Stagger className="mt-16 grid grid-cols-2 gap-6">
          {featuredProjects.map((p) => (
            <StaggerItem key={p.slug}>
              <ProjectCard project={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>

      <Reveal className="mt-12 flex justify-center px-5">
        <Button href="/work" variant="night">
          See all the work
        </Button>
      </Reveal>
    </Section>
  )
}
