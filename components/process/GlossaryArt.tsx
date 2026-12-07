'use client'
import { motion, useReducedMotion, type Transition } from 'framer-motion'
import { Check, Eye, Lock, Search } from 'lucide-react'
import { Mark } from '@/components/brand/Logo'
import { EASE } from '@/lib/motion'

export type GlossaryArtKind =
  | 'domain'
  | 'hosting'
  | 'responsive'
  | 'seo'
  | 'preview'
  | 'webapp'
  | 'install'
  | 'deploy'

const view = { once: true, margin: '0px 0px -15% 0px' } as const
const t = (delay = 0, duration = 0.8): Transition => ({ duration, delay, ease: EASE })

/** Small illustrations for the glossary cards, drawn in code so they stay crisp, light and on brand. */
export function GlossaryArt({ kind }: { kind: GlossaryArtKind }) {
  const reduce = useReducedMotion()
  const Art = ART[kind]
  return (
    <div
      aria-hidden
      className="relative mb-5 grid h-36 place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[radial-gradient(120%_120%_at_50%_0%,rgb(255_106_0/0.12),transparent_60%),#1D1A2B]"
    >
      <Art reduce={!!reduce} />
    </div>
  )
}

type ArtProps = { reduce: boolean }

function Domain({ reduce }: ArtProps) {
  return (
    <div className="flex max-w-[92%] items-center gap-2 rounded-full border border-white/10 bg-night py-2.5 pl-3.5 pr-4 shadow-lift">
      <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
      <motion.span
        className="overflow-hidden whitespace-nowrap font-display text-[14px] font-bold text-cream"
        initial={{ clipPath: reduce ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={view}
        transition={{ duration: 1.2, delay: 0.3, ease: 'linear' }}
      >
        yourname<span className="text-ember">.com</span>
      </motion.span>
      <motion.span
        className="h-4 w-[2px] bg-ember"
        animate={reduce ? {} : { opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  )
}

function Hosting({ reduce }: ArtProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="space-y-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={t(0.1 * i)}
            className="flex h-7 w-28 items-center gap-1.5 rounded-lg border border-white/10 bg-night px-2.5"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, delay: i * 0.3, repeat: Infinity }}
            />
            <span className="h-1.5 w-1.5 rounded-full bg-apricot/70" />
            <span className="ml-auto h-1 w-10 rounded-full bg-white/15" />
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={view}
        transition={t(0.45)}
        className="flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1.5 text-[12px] font-bold text-emerald-300"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Online
      </motion.div>
    </div>
  )
}

function Responsive(_: ArtProps) {
  const blocks = ['bg-ember', 'bg-lilac', 'bg-apricot']
  return (
    <div className="flex items-end gap-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={t(0)}
        className="flex flex-col items-center"
      >
        <div className="w-32 rounded-lg border-2 border-white/25 bg-night p-1.5">
          <div className="mb-1 h-2 rounded-sm bg-white/15" />
          <div className="grid grid-cols-3 gap-1">
            {blocks.map((b, i) => (
              <motion.div
                key={b}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={view}
                transition={t(0.25 + i * 0.1, 0.6)}
                className={`h-9 origin-bottom rounded-sm ${b}`}
              />
            ))}
          </div>
        </div>
        <div className="h-2 w-6 bg-white/25" />
        <div className="h-1 w-14 rounded-full bg-white/25" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={t(0.15)}
        className="w-11 rounded-[9px] border-2 border-white/25 bg-night p-1"
      >
        <div className="mx-auto mb-1 h-0.5 w-3 rounded-full bg-white/30" />
        <div className="space-y-1">
          {blocks.map((b, i) => (
            <motion.div
              key={b}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={view}
              transition={t(0.55 + i * 0.1, 0.6)}
              className={`h-4 origin-left rounded-[3px] ${b}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

function Seo(_: ArtProps) {
  return (
    <div className="w-[86%] space-y-2">
      <div className="flex items-center gap-2 rounded-full bg-cream px-3 py-1.5">
        <Search className="h-3.5 w-3.5 text-night/50" />
        <span className="text-[12px] text-night/70">your business name</span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={t(0.35)}
        className="rounded-xl border border-ember/40 bg-night px-3 py-2"
      >
        <div className="flex items-center gap-1.5">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-ember text-[7px] font-bold text-night">Y</span>
          <span className="text-[10px] text-cream/50">yourname.com</span>
        </div>
        <p className="mt-0.5 font-display text-[13px] font-bold text-lilac">Your Business, what you do best</p>
        <div className="mt-1 h-1 w-4/5 rounded-full bg-white/15" />
      </motion.div>
      <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
    </div>
  )
}

function Preview(_: ArtProps) {
  return (
    <div className="flex w-full flex-col items-center gap-2.5">
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={t(0.45)}
        className="flex items-center gap-1 rounded-full bg-apricot px-2.5 py-1 text-[11px] font-bold text-night"
      >
        <Eye className="h-3 w-3" /> Preview, not live yet
      </motion.span>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={view}
        transition={t(0.1)}
        className="flex max-w-[92%] items-center gap-2 rounded-full border border-white/10 bg-night px-3.5 py-2 shadow-lift"
      >
        <Lock className="h-3.5 w-3.5 shrink-0 text-cream/50" />
        <span className="truncate text-[12.5px] text-cream/85">preview.yourname.com</span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={view}
        transition={t(0.8)}
        className="text-[11.5px] text-cream/50"
      >
        Only people with the link can see it
      </motion.p>
    </div>
  )
}

function WebApp(_: ArtProps) {
  const bars = [40, 65, 50, 85, 70]
  return (
    <div className="flex h-[104px] w-48 overflow-hidden rounded-xl border border-white/10 bg-night">
      <div className="flex w-8 flex-col items-center gap-2 border-r border-white/10 py-2.5">
        <span className="h-3 w-3 rounded bg-ember" />
        <span className="h-1.5 w-3.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-3.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-3.5 rounded-full bg-white/20" />
      </div>
      <div className="flex flex-1 flex-col p-2.5">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-12 rounded-full bg-white/25" />
          <span className="h-4 w-4 rounded-full bg-lilac" />
        </div>
        <div className="mt-auto flex h-14 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 4 }}
              whileInView={{ height: `${h}%` }}
              viewport={view}
              transition={t(0.2 + i * 0.08, 0.7)}
              className={`flex-1 rounded-t-[3px] ${i === 3 ? 'bg-ember' : 'bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Install(_: ArtProps) {
  return (
    <div className="w-[92px] rounded-[16px] border-2 border-white/25 bg-night px-2 pb-2.5 pt-2">
      <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-white/30" />
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) =>
          i === 4 ? (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={view}
              transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.5 }}
              className="grid aspect-square place-items-center rounded-[6px] bg-cream text-night ring-2 ring-ember"
            >
              <Mark code={false} className="h-3 w-auto" />
            </motion.span>
          ) : (
            <span key={i} className="aspect-square rounded-[6px] bg-white/15" />
          ),
        )}
      </div>
    </div>
  )
}

function Deploy(_: ArtProps) {
  return (
    <div className="w-[82%] rounded-xl border border-white/10 bg-night p-3">
      <div className="flex items-center justify-between text-[11px] text-cream/50">
        <span>Publishing update</span>
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={view}
          transition={t(1.4, 0.5)}
          className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 font-bold text-emerald-300"
        >
          <Check className="h-3 w-3" strokeWidth={3} /> Live
        </motion.span>
      </div>
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={view}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
          className="h-full rounded-full bg-[linear-gradient(90deg,#FF6A00,#FF9E5E,#C9B6FF)]"
        />
      </div>
      <div className="mt-2.5 space-y-1">
        <div className="h-1 w-3/4 rounded-full bg-white/15" />
        <div className="h-1 w-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  )
}

const ART: Record<GlossaryArtKind, (p: ArtProps) => JSX.Element> = {
  domain: Domain,
  hosting: Hosting,
  responsive: Responsive,
  seo: Seo,
  preview: Preview,
  webapp: WebApp,
  install: Install,
  deploy: Deploy,
}
