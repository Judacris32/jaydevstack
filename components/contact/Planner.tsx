'use client'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mail, MessageCircle } from 'lucide-react'
import { planner } from '@/content/pages'
import { EMAIL, whatsappLink } from '@/content/site'
import { cn } from '@/lib/cn'
import { EASE } from '@/lib/motion'

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-11 items-center gap-2 rounded-full border px-4 font-display text-sm font-bold transition-colors duration-300',
        active ? 'border-ember bg-ember text-night' : 'hairline bg-card text-fg/80 hover:border-ember hover:text-ember-deep dark:hover:text-apricot',
      )}
    >
      {active && <Check className="h-4 w-4" strokeWidth={3} />}
      {children}
    </button>
  )
}

function Step({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t hairline pt-6 first:border-0 first:pt-0">
      <legend className="font-display text-lg font-bold tracking-[-0.02em]">{label}</legend>
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </fieldset>
  )
}

/** Turns a visitor's choices into a ready-made WhatsApp message or email. No backend needed. */
export function Planner() {
  const [type, setType] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [timing, setTiming] = useState('')
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')

  const toggle = (f: string) => setFeatures((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]))

  const message = useMemo(() => {
    const lines = [`Hi JayDev${name ? `, I'm ${name.trim()}` : ''}. I'd like to talk about a project.`, '']
    if (type) lines.push(`Project: ${type}`)
    if (features.length) lines.push(`Features: ${features.join(', ')}`)
    if (timing) lines.push(`Timing: ${timing}`)
    if (details.trim()) lines.push('', details.trim())
    return lines.join('\n')
  }, [type, features, timing, name, details])

  const send = (via: 'whatsapp' | 'email') => {
    if (!type) {
      setError('Pick what you’re building first, even if it’s “Not sure yet”.')
      document.getElementById('planner-type')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setError('')
    if (via === 'whatsapp') window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    else window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`New project: ${type}`)}&body=${encodeURIComponent(message)}`
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6 rounded-[2rem] border hairline bg-card p-6 shadow-card md:p-8" noValidate>
        <div id="planner-type">
          <Step label="What are you building?">
            <div className="flex flex-wrap gap-2">
              {planner.types.map((t) => (
                <Chip
                  key={t}
                  active={type === t}
                  onClick={() => {
                    setType(t)
                    setError('')
                  }}
                >
                  {t}
                </Chip>
              ))}
            </div>
            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="mt-3 text-sm font-medium text-ember-deep dark:text-apricot">
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </Step>
        </div>
        <Step label="Anything it must do?" hint="Pick as many as you like, or skip this.">
          <div className="flex flex-wrap gap-2">
            {planner.features.map((f) => (
              <Chip key={f} active={features.includes(f)} onClick={() => toggle(f)}>
                {f}
              </Chip>
            ))}
          </div>
        </Step>
        <Step label="When would you like to start?">
          <div className="flex flex-wrap gap-2">
            {planner.timing.map((t) => (
              <Chip key={t} active={timing === t} onClick={() => setTiming(timing === t ? '' : t)}>
                {t}
              </Chip>
            ))}
          </div>
        </Step>
        <Step label="A little about you">
          <div className="grid gap-3">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="h-12 w-full rounded-2xl border hairline bg-bg px-4 outline-none transition-colors placeholder:text-muted focus:border-ember"
              />
            </label>
            <label className="block">
              <span className="sr-only">Project details</span>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={4}
                placeholder="A few lines about the business, the audience or any sites you like"
                className="w-full resize-y rounded-2xl border hairline bg-bg px-4 py-3 outline-none transition-colors placeholder:text-muted focus:border-ember"
              />
            </label>
          </div>
        </Step>
      </form>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[2rem] bg-night p-6 text-cream shadow-lift md:p-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-apricot">Your message</p>
          <motion.pre
            key={message}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="mt-4 min-h-[10rem] whitespace-pre-wrap break-words rounded-2xl bg-white/[0.06] p-5 font-sans text-[0.95rem] leading-relaxed text-cream/85"
          >
            {message}
          </motion.pre>
          <div className="mt-5 grid gap-3">
            <button
              type="button"
              onClick={() => send('whatsapp')}
              className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-ember font-display font-bold text-night transition-colors duration-500 hover:bg-violet hover:text-cream"
            >
              <MessageCircle className="h-5 w-5" /> Send on WhatsApp
            </button>
            <button
              type="button"
              onClick={() => send('email')}
              className="flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/10 font-display font-bold transition-colors duration-500 hover:border-cream hover:bg-cream hover:text-night"
            >
              <Mail className="h-5 w-5" /> Send by email
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-cream/50">Nothing is sent until you press send in WhatsApp or your email app.</p>
        </div>
      </div>
    </div>
  )
}
