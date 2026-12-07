'use client'
import { Search } from 'lucide-react'
import { openSearch } from './CommandPalette'

export function SearchButton() {
  return (
    <button
      type="button"
      onClick={openSearch}
      className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-6 font-display font-bold text-white backdrop-blur-md transition-colors duration-500 hover:border-cream hover:bg-cream hover:text-night sm:w-auto"
    >
      <Search className="h-[18px] w-[18px]" /> Search the site
    </button>
  )
}
