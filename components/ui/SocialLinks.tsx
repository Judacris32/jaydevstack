import { SOCIALS } from '@/content/site'
import { BrandIcon } from './BrandIcon'
import { cn } from '@/lib/cn'

// Official brand colours. On hover each badge flips to white with the logo in its brand colour.
const BRAND = {
  LinkedIn: { bg: '#0A66C2', hover: '#0A66C2', glow: 'rgb(10 102 194 / 0.55)' },
  Instagram: {
    bg: 'radial-gradient(circle at 30% 107%, #FDF497 0%, #FDF497 5%, #FD5949 45%, #D6249F 60%, #285AEB 90%)',
    hover: '#E4405F',
    glow: 'rgb(214 36 159 / 0.5)',
  },
  X: { bg: '#000000', hover: '#000000', glow: 'rgb(255 255 255 / 0.25)' },
} as const

/** Social profile badges in their real brand colours. Links come from content/site.ts. */
export function SocialLinks({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const items = SOCIALS.filter((s) => s.href)
  if (!items.length) return null
  return (
    <ul className={cn('flex flex-wrap gap-2.5', className)}>
      {items.map((s) => {
        const b = BRAND[s.label]
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label}, ${s.handle}`}
              title={`${s.label} · ${s.handle}`}
              style={{ ['--brand-bg' as string]: b.bg, ['--brand-hover' as string]: b.hover, ['--brand-glow' as string]: b.glow }}
              className={cn(
                'grid place-items-center rounded-full text-white ring-1 ring-white/15 transition-all duration-500 ease-out [background:var(--brand-bg)]',
                'hover:-translate-y-1 hover:text-[var(--brand-hover)] hover:shadow-[0_10px_28px_-6px_var(--brand-glow)] hover:ring-white hover:[background:#FFFFFF]',
                size === 'lg' ? 'h-12 w-12' : 'h-11 w-11',
              )}
            >
              <BrandIcon name={s.label} className={size === 'lg' ? 'h-5 w-5' : 'h-[18px] w-[18px]'} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
