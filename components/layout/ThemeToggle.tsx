'use client'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Inline script for <head> so the saved theme applies before the first paint. */
export const themeScript = `(function(){try{var t=localStorage.getItem('jd-theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})()`

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false)
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), [])
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('jd-theme', next ? 'dark' : 'light')
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', next ? '#0B0A14' : '#FFFBF7')
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn('grid h-11 w-11 place-items-center rounded-full border transition-colors duration-500', className)}
    >
      {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  )
}
