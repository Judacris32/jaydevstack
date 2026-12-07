'use client'
import Link from 'next/link'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { NAV, EMAIL, whatsappLink } from '@/content/site'
import { Lockup } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { EASE } from '@/lib/motion'

const LINKS = [...NAV, { label: 'Contact', href: '/contact' }]

/** Full-screen menu revealed with a growing circle from the Menu tab. */
export function MobileMenu({ onClose }: { onClose: () => void }) {

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ clipPath: 'circle(0% at 88% 94%)' }}
      animate={{ clipPath: 'circle(150% at 88% 94%)' }}
      exit={{ clipPath: 'circle(0% at 88% 94%)' }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-night px-5 pb-10 pt-5 text-cream"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-ember/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-violet/25 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <Lockup />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 transition-colors duration-500 hover:bg-cream hover:text-night"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Menu" className="relative mt-10 flex-1">
        <ul>
          {LINKS.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 + i * 0.05, ease: EASE }}
              className="border-b border-white/10"
            >
              <Link href={item.href} onClick={onClose} className="group flex items-center justify-between py-4">
                <span className="font-display text-[2.4rem] font-extrabold leading-none tracking-[-0.04em]">{item.label}</span>
                <ArrowUpRight className="h-6 w-6 text-apricot transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
        className="relative mt-8 space-y-5"
      >
        <SocialLinks />
        <Button href={whatsappLink()} external className="w-full">
          Chat on WhatsApp
        </Button>
        <a href={`mailto:${EMAIL}`} className="block break-all text-center text-sm text-cream/80 underline decoration-white/25 underline-offset-4">
          {EMAIL}
        </a>
      </motion.div>
    </motion.div>
  )
}
