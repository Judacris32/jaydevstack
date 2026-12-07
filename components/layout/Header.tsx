'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { NAV } from '@/content/site'
import { Lockup } from '@/components/brand/Logo'
import { Container } from '@/components/ui/primitives'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from './ThemeToggle'
import { openSearch } from './CommandPalette'
import { Search } from 'lucide-react'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'

/** Floating island navbar: glass over the hero, solid once scrolled, hides on scroll down. */
export function Header() {
  const pathname = usePathname()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const last = useRef(0)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 24)
    const delta = y - last.current
    if (y > 180 && delta > 6) setHidden(true)
    else if (delta < -6 || y < 180) setHidden(false)
    last.current = y
  })

  useEffect(() => setHidden(false), [pathname])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#FF6A00,#FF9E5E,#C9B6FF,#7C3AED)]"
      />
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -120 : 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
      >
        <Container>
          <div
            className={cn(
              'flex h-16 items-center justify-between rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow,color] duration-500 md:h-[72px] md:pl-6',
              scrolled ? 'glass-light hairline text-fg shadow-card' : 'glass-dark border-white/10 text-cream',
            )}
          >
            <Link href="/" aria-label="JayDev Stack, home" className="shrink-0">
              <Lockup />
            </Link>

            <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
              <ul className="flex items-center gap-1">
                {NAV.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        onMouseEnter={() => setHovered(item.href)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'relative z-10 flex h-11 flex-col items-center justify-center px-5 font-display text-[0.95rem] font-semibold transition-opacity duration-300',
                          active ? 'opacity-100' : 'opacity-75 hover:opacity-100',
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className={cn(
                            'absolute bottom-1.5 h-[5px] w-[5px] rounded-full bg-ember transition-transform duration-500',
                            active ? 'scale-100' : 'scale-0',
                          )}
                        />
                      </Link>
                      {hovered === item.href && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className={cn('absolute inset-0 rounded-full', scrolled ? 'bg-fg/[0.07]' : 'bg-white/[0.12]')}
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search projects and pages"
                title="Search (Ctrl K)"
                className={cn(
                  'grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500',
                  scrolled ? 'hairline hover:bg-fg hover:text-bg' : 'border-white/15 hover:bg-cream hover:text-night',
                )}
              >
                <Search className="h-[18px] w-[18px]" />
              </button>
              <ThemeToggle className={scrolled ? 'hairline hover:bg-fg hover:text-bg' : 'border-white/15 hover:bg-cream hover:text-night'} />
              <Button href="/contact" size="md" className="hidden md:inline-flex">
                Let&rsquo;s talk
              </Button>
            </div>
          </div>
        </Container>
      </motion.header>
    </>
  )
}
