import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/content/home'
import { projectBySlug } from '@/content/projects'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'

/** Four service cards, each led by a real project it produced. */
export function Services() {
  return (
    <Section tone="alt" decor="flip">
      <Container>
        <SectionHeading
          tone="alt"
          kicker="What we build"
          title={(a) => <>Four kinds of website, each built {a('properly')}</>}
          text="From the first sketch to the live link: design, development and launch, handled by one accountable team."
        />
        <Stagger className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {services.map((s) => {
            const example = projectBySlug(s.example)
            return (
              <StaggerItem key={s.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border hairline bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative mx-2.5 mt-2.5 aspect-[16/8] overflow-hidden rounded-[1.25rem] bg-night">
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="h-6 w-1.5 rounded-full bg-ember" />
                      <h3 className="text-h3">{s.title}</h3>
                    </div>
                    <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((pt) => (
                        <li key={pt} className="rounded-full bg-bg-alt px-3.5 py-1.5 text-sm font-medium text-fg/80 dark:bg-night-3">
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {example && (
                      <Link
                        href={`/work/${example.slug}`}
                        className="mt-auto flex items-center justify-between border-t hairline pt-5 text-sm text-muted transition-colors hover:text-fg"
                        style={{ marginTop: 'auto' }}
                      >
                        <span>
                          See it in <span className="font-display font-bold text-fg">{example.title}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                      </Link>
                    )}
                  </div>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Container>
    </Section>
  )
}
