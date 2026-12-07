import { cn } from '@/lib/cn'
import type { Tone } from './primitives'

/**
 * Decorative layer behind a section: soft glows, flowing waves and a faint dot texture,
 * matched to the section's colour. `flip` mirrors it so neighbouring sections don't look identical.
 * Sits behind the content (the section is an isolated stacking context).
 */
export function SectionDecor({ tone, flip = false }: { tone: Tone; flip?: boolean }) {
  const mirror = flip ? '-scale-x-100' : ''

  if (tone === 'night') {
    return (
      <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10', mirror)}>
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_0%_0%,rgb(124_58_237/0.35),transparent_60%),radial-gradient(60%_60%_at_100%_100%,rgb(255_106_0/0.22),transparent_60%)]" />
        <svg className="absolute -left-10 -top-10 h-[70%] w-[55%] opacity-70" viewBox="0 0 600 400" preserveAspectRatio="none">
          <defs>
            <linearGradient id="dk-a" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#7C3AED" stopOpacity="0.7" />
              <stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0H600C470 40 300 120 180 240C110 310 50 360 0 400Z" fill="url(#dk-a)" />
          <path d="M0 330C120 250 260 110 600 0" fill="none" stroke="#C9B6FF" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
        <svg className="absolute -bottom-px left-0 h-28 w-full md:h-40" viewBox="0 0 1440 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="dk-b" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#7C3AED" stopOpacity="0.25" />
              <stop offset="0.55" stopColor="#FF6A00" stopOpacity="0.55" />
              <stop offset="1" stopColor="#7C3AED" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d="M0 120C240 90 420 150 640 110C860 70 980 30 1180 70C1300 95 1380 120 1440 110V160H0Z" fill="url(#dk-b)" />
        </svg>
        <div className="dot-texture absolute inset-0 opacity-[0.18] [--dot:255_244_236]" />
      </div>
    )
  }

  if (tone === 'lilac' || tone === 'apricot' || tone === 'ember') {
    return (
      <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10', mirror)}>
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_100%_0%,rgb(255_255_255/0.45),transparent_60%),radial-gradient(50%_60%_at_0%_100%,rgb(124_58_237/0.16),transparent_65%)]" />
        <svg className="absolute -right-10 top-0 h-full w-[60%] opacity-60" viewBox="0 0 600 600" preserveAspectRatio="none">
          <path d="M600 0C470 80 420 200 470 330C520 460 470 540 360 600H600Z" fill="#FFFFFF" fillOpacity="0.22" />
          <path d="M600 60C500 140 470 250 520 360C560 450 520 530 430 600" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" />
        </svg>
        <svg className="absolute -bottom-px left-0 h-24 w-full md:h-32" viewBox="0 0 1440 140" preserveAspectRatio="none">
          <path d="M0 90C260 50 460 130 720 100C980 70 1180 20 1440 60V140H0Z" fill="#FFFFFF" fillOpacity="0.18" />
        </svg>
        <div className="dot-texture absolute inset-0 opacity-[0.22] [--dot:11_10_20]" />
      </div>
    )
  }

  // Light sections (default and alt)
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10', mirror)}>
      <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-lilac/40 blur-[100px] dark:bg-violet/25" />
      <div className="absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-apricot/35 blur-[110px] dark:bg-ember/15" />
      <svg className="absolute right-0 top-0 h-[60%] w-[50%] max-w-[720px]" viewBox="0 0 600 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lt-a" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0" stopColor="#FF6A00" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FF6A00" stopOpacity="0.45" />
            <stop offset="1" stopColor="#7C3AED" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path d="M80 0C200 90 330 120 600 70" fill="none" stroke="url(#lt-a)" strokeWidth="2" />
        <path d="M200 0C300 120 420 170 600 150" fill="none" stroke="url(#lt-a)" strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M330 0C400 110 480 200 600 230" fill="none" stroke="url(#lt-a)" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
      <div className="dot-texture absolute inset-0 opacity-[0.35] [--dot:11_10_20] [mask-image:radial-gradient(60%_50%_at_15%_20%,#000,transparent)] dark:[--dot:255_244_236]" />
    </div>
  )
}
