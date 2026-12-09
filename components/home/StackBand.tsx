import {
  siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer, siNodedotjs, siSupabase, siPostgresql,
  siPrisma, siVercel, siFigma, siGithub, siVite, siMongodb, siDocker, siExpress,
  type SimpleIcon,
} from 'simple-icons'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'

const FRONT: SimpleIcon[] = [siVite, siFigma, siVercel, siNextdotjs, siReact, siTypescript, siTailwindcss, siFramer]
const BACK: SimpleIcon[] = [siPostgresql, siPrisma, siMongodb, siDocker, siGithub, siNodedotjs, siExpress, siSupabase]

/** Brand colour, unless it is very dark (Next.js, Vercel, GitHub): those follow the text colour so they read in both themes. */
function chipColour(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum < 0.35 ? 'currentColor' : `#${hex}`
}

function Chip({ icon, hidden }: { icon: SimpleIcon; hidden?: boolean }) {
  return (
    <li aria-hidden={hidden} className="shrink-0">
      <div className="rounded-full bg-[linear-gradient(100deg,#FF6A00_0%,#FF9E5E_35%,#C9B6FF_70%,#7C3AED_100%)] p-[1.5px]">
        <div className="flex h-12 items-center gap-2.5 rounded-full bg-white px-5 text-night shadow-[0_6px_20px_-10px_rgb(124_58_237/0.35)] md:h-14 md:gap-3 md:px-6 dark:bg-[#160B22] dark:text-cream dark:shadow-none">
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
          <Chip key={icon.slug + i} icon={icon} hidden={i >= icons.length} />
        ))}
      </ul>
    </div>
  )
}

/** The toolkit: aurora band that follows the theme, with two sliding rows of gradient-bordered tool chips. */
export function StackBand() {
  return (
    <Section tone="deep">
      <Container className="relative">
        <SectionHeading
          tone="deep"
          kicker="The toolkit"
          title={(a) => <>Modern tools, picked for {a('speed')} and staying power</>}
          text="The same stack trusted by product teams around the world, so your site is fast today and easy to grow tomorrow."
        />
      </Container>
      <div className="mt-12 space-y-3 md:mt-14 md:space-y-4">
        <Row icons={FRONT} />
        <Row icons={BACK} reverse />
      </div>
    </Section>
  )
}
