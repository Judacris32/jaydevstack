import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { NAV, EMAIL, STUDIO, WHATSAPP_DISPLAY, whatsappLink } from '@/content/site'
import { Lockup } from '@/components/brand/Logo'
import { Container } from '@/components/ui/primitives'

/** Always-dark footer with the brand bio, links, socials and contact details. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-night pb-32 pt-20 text-cream md:pt-24 lg:pb-12">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-ember/15 blur-[120px]" />
      <Container className="relative">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Lockup />
            <p className="mt-6 max-w-sm text-cream/65">
              A design and development company building premium websites, online stores and web apps for clients around the world.
            </p>
            <SocialLinks className="mt-7" />
          </div>

          <div className="lg:col-span-3">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-apricot">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {[...NAV, { label: 'Contact', href: '/contact' }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-sweep group text-cream/75">
                    {l.label}
                    <ArrowUpRight
                      aria-hidden
                      className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-5">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-apricot">Say hello</p>
            <a
              href={`mailto:${EMAIL}`}
              className="link-sweep group mt-5 font-display text-lg font-bold [overflow-wrap:anywhere] sm:text-xl lg:text-2xl"
            >
              {EMAIL}
              <ArrowUpRight className="h-5 w-5 shrink-0 text-ember transition-transform duration-500 group-hover:rotate-45" />
            </a>
            <div className="mt-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-sweep text-cream/75">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-cream/70">Taking on new projects · working with clients worldwide</span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {STUDIO.name}. Designed and built in-house.
          </p>
          <p>Made for phones first.</p>
        </div>
      </Container>
    </footer>
  )
}
