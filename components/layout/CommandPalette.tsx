'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CornerDownLeft, FileText, Search } from 'lucide-react'
import { projects } from '@/content/projects'
import { NAV } from '@/content/site'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'

type Item = { id: string; label: string; hint: string; href: string; image?: string }

const PAGES: Item[] = [...NAV, { label: 'Contact', href: '/contact' }].map((n) => ({ id: n.href, label: n.label, hint: 'Page', href: n.href }))
const PROJECTS: Item[] = projects.map((p) => ({ id: p.slug, label: p.title, hint: p.kind, href: `/work/${p.slug}`, image: p.cover }))

/** Opens the search palette from anywhere: openSearch() */
export const openSearch = () => window.dispatchEvent(new Event('jd:search'))

/** Quick search across pages and projects. Opens with Ctrl+K or Cmd+K, or the search buttons. */
export function CommandPalette() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [index, setIndex] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const all = [...PAGES, ...PROJECTS]
    if (!term) return [...PAGES, ...PROJECTS.slice(0, 5)]
    return all.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(term))
  }, [q])

  const close = useCallback(() => {
    setOpen(false)
    setQ('')
    setIndex(0)
  }, [])

  const go = useCallback(
    (item: Item) => {
      close()
      router.push(item.href)
    },
    [close, router],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('jd:search', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('jd:search', onOpen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    setTimeout(() => input.current?.focus(), 50)
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => setIndex(0), [q])

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    }
    if (e.key === 'Enter' && results[index]) go(results[index])
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-night/60 px-3 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border hairline bg-card text-fg shadow-lift"
          >
            <div className="flex items-center gap-3 border-b hairline px-5">
              <Search aria-hidden className="h-5 w-5 text-muted" />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Search projects and pages"
                aria-label="Search projects and pages"
                aria-controls="search-results"
                aria-activedescendant={results[index] ? `res-${results[index].id}` : undefined}
                className="h-16 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              />
              <kbd className="hidden rounded-md border hairline px-2 py-1 text-xs text-muted sm:block">Esc</kbd>
            </div>
            <ul id="search-results" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-4 py-10 text-center text-muted">No results for &ldquo;{q}&rdquo;</li>}
              {results.map((r, i) => (
                <li key={r.id} id={`res-${r.id}`} role="option" aria-selected={i === index}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => go(r)}
                    className={cn('flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors', i === index && 'bg-fg/[0.06]')}
                  >
                    <span className="relative grid h-10 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-bg-alt">
                      {r.image ? <Image src={r.image} alt="" fill sizes="56px" className="object-cover object-top" /> : <FileText className="h-4 w-4 text-muted" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display font-bold">{r.label}</span>
                      <span className="block truncate text-sm text-muted">{r.hint}</span>
                    </span>
                    {i === index ? <CornerDownLeft className="h-4 w-4 text-ember" /> : <ArrowRight className="h-4 w-4 text-muted/50" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
