import {
  siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer, siNodedotjs, siSupabase, siPostgresql,
  siPrisma, siVercel, siFigma, siGithub, siVite, siMongodb, siDocker, siExpress,
  type SimpleIcon,
} from 'simple-icons'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Stagger, StaggerItem } from '@/components/motion/Reveal'

const TOOLS: SimpleIcon[] = [
  siVite, siFigma, siVercel, siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer,
  siPostgresql, siPrisma, siMongodb, siDocker, siGithub, siNodedotjs, siExpress, siSupabase,
]

/** Brand colour, unless it is too dark to read on a dark chip. */
function chipColour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum < 0.35 ? '#FFF4EC' : `#${hex}`
}

/** The toolkit: deep plum band with flowing shapes and gradient-bordered tool chips. */
export function StackBand() {
  return (
    <Section tone="night">
      {/* Plum base and warm corner glow, beneath the shared dark decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(160deg,#1A0A26_0%,#14091F_55%,#1E0B1F_100%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-ember/35 blur-[120px]" />
      <Container className="relative">
        <SectionHeading
          tone="night"
          kicker="The toolkit"
          title={(a) => <>Modern tools, picked for {a('speed')} and staying power</>}
          text="The same stack trusted by product teams around the world, so your site is fast today and easy to grow tomorrow."
        />
        <Stagger className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-2.5 md:mt-14 md:gap-4">
          {TOOLS.map((icon) => (
            <StaggerItem key={icon.slug}>
              <div className="group rounded-full bg-[linear-gradient(100deg,#FF6A00_0%,#FF9E5E_35%,#C9B6FF_70%,#7C3AED_100%)] p-[1.5px] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgb(255_106_0/0.6)]">
                <div className="flex h-11 items-center gap-2.5 rounded-full bg-[#160B22] px-4 transition-colors duration-500 group-hover:bg-[#22102F] md:h-14 md:gap-3 md:px-6">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-5 md:w-5" fill={chipColour(icon.hex)} aria-hidden>
                    <path d={icon.path} />
                  </svg>
                  <span className="whitespace-nowrap font-display text-sm font-bold tracking-[-0.01em] text-cream transition-colors duration-500 group-hover:text-apricot md:text-[1.02rem]">
                    {icon.title === 'Framer' ? 'Framer Motion' : icon.title}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  )
}
