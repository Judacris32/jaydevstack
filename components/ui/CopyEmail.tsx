'use client'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { EMAIL } from '@/content/site'
import { cn } from '@/lib/cn'

/** Copies the contact email and confirms with a tick. */
export function CopyEmail({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const el = document.createElement('textarea')
      el.value = EMAIL
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      el.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={cn(
        'group inline-flex h-14 items-center gap-3 rounded-full px-6 font-display text-[0.95rem] font-bold transition-colors duration-500',
        tone === 'dark'
          ? 'border border-white/20 bg-white/10 text-white backdrop-blur-md hover:border-cream hover:bg-cream hover:text-night'
          : 'border border-fg/15 bg-card text-fg hover:border-fg hover:bg-fg hover:text-bg',
        className,
      )}
    >
      {copied ? <Check className="h-[18px] w-[18px] text-ember" /> : <Copy className="h-[18px] w-[18px]" />}
      <span>{copied ? 'Email copied' : 'Copy email'}</span>
    </button>
  )
}
