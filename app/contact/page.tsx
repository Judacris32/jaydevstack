import type { Metadata } from 'next'
import { pageHeroes, nextSteps } from '@/content/pages'
import { EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '@/content/site'
import { PageHero } from '@/components/ui/PageHero'
import { Container, Section } from '@/components/ui/primitives'
import { SectionHeading } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Planner } from '@/components/contact/Planner'
import { Faq } from '@/components/home/Faq'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project with JayDev Stack. Plan it in a minute, then send it on WhatsApp or by email.',
  alternates: { canonical: '/contact' },
}

const LEADS = ['First', 'Next', 'Then']

export default function ContactPage() {
  const h = pageHeroes.contact
  return (
    <>
      <PageHero kicker={h.kicker} title={h.title} accent={h.accent} text={h.text} image={h.image} crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}>
        <div className="flex flex-col items-center gap-5">
          <a href={`mailto:${EMAIL}`} className="font-display text-[clamp(1.25rem,4.2vw,2.6rem)] font-extrabold tracking-[-0.03em] underline decoration-ember decoration-[3px] underline-offset-[10px] [overflow-wrap:anywhere] hover:text-apricot">
            {EMAIL}
          </a>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Button href={whatsappLink()} external className="w-full sm:w-auto">
              WhatsApp {WHATSAPP_DISPLAY}
            </Button>
            <CopyEmail className="w-full justify-center sm:w-auto" />
          </div>
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-cream/60">Or find us on</p>
            <SocialLinks size="lg" className="justify-center" />
          </div>
        </div>
      </PageHero>

      <Section tone="alt">
        <Container>
          <SectionHeading
            tone="alt"
            kicker="Plan your project"
            title={(a) => <>Tell us the shape of it in a {a('minute')}</>}
            text="Tap a few options and your message writes itself. Send it on WhatsApp or by email, whichever you prefer."
          />
          <div className="mt-12 md:mt-14">
            <Planner />
          </div>
        </Container>
      </Section>

      <Section tone="night" decor="flip">
        <Container>
          <SectionHeading tone="night" kicker="What happens next" title={(a) => <>Three steps to a {a('clear')} plan</>} />
          <Stagger className="mt-12 grid gap-5 md:mt-14 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <StaggerItem key={s.title}>
                <div className="h-full rounded-[1.75rem] border border-white/10 bg-night-2 p-7">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-apricot">{LEADS[i]}</p>
                  <h3 className="mt-2 text-h3 text-cream">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-cream/70">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Faq />
    </>
  )
}
