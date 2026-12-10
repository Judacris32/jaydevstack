import {
  siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer, siNodedotjs, siSupabase, siPostgresql,
  siPrisma, siVercel, siFigma, siGithub, siVite, siMongodb, siDocker, siExpress,
  type SimpleIcon,
} from 'simple-icons'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'

const FRONT: SimpleIcon[] = [siVite, siFigma, siVercel, siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer]
const BACK: SimpleIcon[] = [siPostgresql, siPrisma, siMongodb, siDocker, siGithub, siNodedotjs, siExpress, siSupabase]

/** Brand colour on the white chip; very dark brands (Next.js, Vercel, GitHub) use the ink colour. */
function chipColour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum < 0.35 ? '#0B0A14' : `#${hex}`
}

function Chip({ icon, hidden, warm }: { icon: SimpleIcon; hidden?: boolean; warm?: boolean }) {
  return (
    <li aria-hidden={hidden} className="shrink-0">
      <div className={`rounded-full p-[2px] ${warm ? 'bg-[linear-gradient(120deg,#FFB27A,#FFFFFF_45%,#FFD3B4)] shadow-[0_8px_26px_-10px_rgb(255_106_0/0.55)]' : 'bg-[linear-gradient(120deg,#C9B6FF,#FFFFFF_45%,#DCCDFF)] shadow-[0_8px_26px_-10px_rgb(124_58_237/0.6)]'}`}>
        <div className="flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-night md:h-14 md:gap-3 md:px-6">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] md:h-5 md:w-5" fill={chipColour(icon.hex)} aria-hidden>
            <path d={icon.path} />
          </svg>
          <span className="whitespace-nowrap font-display text-[0.95rem] font-bold tracking-[-0.01em] md:text-[1.02rem]">
            {icon.title === 'Framer' ? 'Framer Motion' : icon.title}
          </span>
        </div>
      </div>
    </li>
  )
}

/** One sliding row. The sealed frame stops the moving strip from widening the page on iPhone Safari. */
function Row({ icons, reverse }: { icons: SimpleIcon[]; reverse?: boolean }) {
  const doubled = [...icons, ...icons]
  return (
    <div className="marquee-frame mask-fade-x">
      <ul className={`flex w-max gap-3 py-1 will-change-transform md:gap-4 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {doubled.map((icon, i) => (
          <Chip key={icon.slug + i} icon={icon} hidden={i >= icons.length} warm={i % 3 === 1} />
        ))}
      </ul>
    </div>
  )
}

/** Wavy lower edge that melts into the next (light) section, traced by a glowing ember-to-violet line. */
function Wave() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-16 w-full md:h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sb-wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#7C3AED" />
          <stop offset="0.45" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <path d="M0 40C240 90 480 95 720 62C960 30 1200 30 1440 58V100H0Z" className="fill-bg" />
      <path d="M0 40C240 90 480 95 720 62C960 30 1200 30 1440 58" fill="none" stroke="url(#sb-wave)" strokeWidth="10" strokeOpacity="0.25" vectorEffect="non-scaling-stroke" />
      <path d="M0 40C240 90 480 95 720 62C960 30 1200 30 1440 58" fill="none" stroke="url(#sb-wave)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** The toolkit: a band that follows the theme (light wash or indigo with glowing arcs), two sliding rows of white tool chips, and a wave into the next section. */
export function StackBand() {
  return (
    <Section tone="deep" className="pb-28 md:pb-40 lg:pb-44">
      <Container className="relative">
        <SectionHeading
          tone="deep"
          kicker="The toolkit"
          title={(a) => <>Modern tools, picked for {a('speed')} and staying power</>}
          text={
            <>
              The same stack trusted by product teams around the world, so your site is <strong className="font-semibold text-fg">fast today</strong> and{' '}
              <strong className="font-semibold text-fg">easy to grow</strong> tomorrow.
            </>
          }
        />
      </Container>
      <div className="mt-12 space-y-3 md:mt-14 md:space-y-4">
        <Row icons={FRONT} />
        <Row icons={BACK} reverse />
      </div>
      <Wave />
    </Section>
  )
}
