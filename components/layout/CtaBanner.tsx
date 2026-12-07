'use client'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Container } from '@/components/ui/primitives'
import { Accent } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { Reveal } from '@/components/motion/Reveal'

/** Contained call-to-action banner shown before the footer on every page except Contact. */
export function CtaBanner() {
  const pathname = usePathname()
  if (pathname.startsWith('/contact')) return null
  return (
    <section aria-labelledby="cta-title" className="bg-bg py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-night px-6 py-16 text-center text-cream md:rounded-[2.5rem] md:px-16 md:py-24">
            <Image
              src="/images/photos/contact.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="-z-20 object-cover object-center"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_10_20/0.82),rgb(11_10_20/0.9))]" />
            <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-ember/40 blur-[90px]" />
            <p className="kicker text-apricot">Start a project</p>
            <h2 id="cta-title" className="mx-auto mt-5 max-w-3xl text-h2 text-balance">
              Got an idea? Let&rsquo;s make it <Accent variant="glow" after=".">real</Accent>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lead text-cream/75">
              Tell us what you&rsquo;re building and who it&rsquo;s for. You&rsquo;ll get a clear plan, a timeline and a quote, with no pressure.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contact" className="w-full sm:w-auto">
                Start a project
              </Button>
              <CopyEmail className="w-full justify-center sm:w-auto" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
