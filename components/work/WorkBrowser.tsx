'use client'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { projects, GROUP_LABELS, type ProjectGroup, type Project } from '@/content/projects'
import { Container, Section } from '@/components/ui/primitives'
import { ProjectCard } from './ProjectCard'
import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'

const CATEGORIES = ['All', ...Array.from(new Set(projects.map((p) => p.category)))] as const
const GROUPS: ProjectGroup[] = ['client', 'product', 'earlier']
const TONES: Record<ProjectGroup, string> = { client: 'bg-bg', product: 'bg-bg-alt', earlier: 'bg-bg' }

const matches = (p: Project, q: string) =>
  !q || [p.title, p.kind, p.category, p.summary, ...p.stack].join(' ').toLowerCase().includes(q.toLowerCase())

/** Filter chips and search across every project, grouped as clients, products and earlier builds. */
export function WorkBrowser() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [query, setQuery] = useState('')

  const grouped = useMemo(
    () =>
      GROUPS.map((g) => ({
        group: g,
        items: projects.filter((p) => p.group === g && (category === 'All' || p.category === category) && matches(p, query)),
      })),
    [category, query],
  )
  const empty = grouped.every((g) => g.items.length === 0)

  return (
    <>
      <div className="sticky top-0 z-30 border-b hairline bg-bg/85 backdrop-blur-xl">
        <Container className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by type">
            {CATEGORIES.map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={cn(
                    'relative h-10 shrink-0 rounded-full px-4 font-display text-sm font-bold transition-colors duration-300',
                    active ? 'text-cream dark:text-night' : 'border hairline text-fg/75 hover:border-ember hover:text-ember-deep dark:hover:text-apricot',
                  )}
                >
                  {active && (
                    <motion.span layoutId="work-filter" transition={{ type: 'spring', stiffness: 400, damping: 34 }} className="absolute inset-0 rounded-full bg-night dark:bg-cream" />
                  )}
                  <span className="relative">{c}</span>
                </button>
              )
            })}
          </div>
          <label className="relative block md:w-72">
            <span className="sr-only">Search projects</span>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, type or tool"
              className="h-11 w-full rounded-full border hairline bg-card pl-11 pr-10 text-[0.95rem] outline-none transition-colors placeholder:text-muted focus:border-ember"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full hover:bg-fg/5">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        </Container>
      </div>

      {grouped.map(({ group, items }) =>
        items.length === 0 ? null : (
          <Section key={group} decor={group === 'product' ? 'flip' : 'auto'} className={cn(TONES[group], 'py-16 md:py-24')}>
            <Container>
              <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <Reveal>
                  <p className="kicker text-ember-deep dark:text-apricot">{GROUP_LABELS[group].title}</p>
                </Reveal>
                <Reveal delay={0.06}>
                  <p className="mt-4 text-lead text-muted text-pretty">{GROUP_LABELS[group].text}</p>
                </Reveal>
              </div>
              <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {items.map((p) => (
                    <motion.li
                      key={p.slug}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <ProjectCard project={p} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            </Container>
          </Section>
        ),
      )}

      {empty && (
        <Section>
          <Container className="text-center">
            <p className="font-display text-2xl font-bold">Nothing matches that yet.</p>
            <p className="mt-2 text-muted">Try another word, or clear the filters.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
              className="mt-6 rounded-full bg-night px-6 py-3 font-display font-bold text-cream transition-colors duration-500 hover:bg-ember hover:text-night dark:bg-cream dark:text-night dark:hover:bg-ember"
            >
              Show everything
            </button>
          </Container>
        </Section>
      )}
    </>
  )
}
