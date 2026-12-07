'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Home, LayoutGrid, Layers, MessageCircle, Menu } from 'lucide-react'
import { MobileMenu } from './MobileMenu'
import { cn } from '@/lib/cn'

const TABS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Work', href: '/work', icon: LayoutGrid },
  { label: 'Services', href: '/services', icon: Layers },
  { label: 'Contact', href: '/contact', icon: MessageCircle },
] as const

/** App-style bottom tab bar for phones and small tablets. */
export function TabBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-3 z-50 lg:hidden"
        style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
      >
        <ul className="glass-dark mx-auto grid h-[66px] max-w-md grid-cols-5 rounded-[24px] border border-white/10 px-1.5 text-cream shadow-lift">
          {TABS.map(({ label, href, icon: Icon }) => {
            const active = isActive(href)
            return (
              <li key={href} className="relative">
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className="relative z-10 flex h-full flex-col items-center justify-center gap-1"
                >
                  <Icon className={cn('h-[21px] w-[21px] transition-colors duration-300', active ? 'text-ember' : 'text-cream/70')} strokeWidth={active ? 2.4 : 1.9} />
                  <span className={cn('font-display text-[10.5px] font-semibold', active ? 'text-cream' : 'text-cream/60')}>{label}</span>
                </Link>
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-1 inset-y-2 rounded-2xl bg-white/[0.09]"
                  />
                )}
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-full w-full flex-col items-center justify-center gap-1"
            >
              <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-ember text-night">
                <Menu className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <span className="font-display text-[10.5px] font-semibold text-cream/60">Menu</span>
            </button>
          </li>
        </ul>
      </nav>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
