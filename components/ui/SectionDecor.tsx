import { cn } from '@/lib/cn'
import type { Tone } from './primitives'

/**
 * Decorative layer behind a section: soft glows and flowing waves,
 * matched to the section's colour. `flip` mirrors it so neighbouring sections don't look identical.
 * Sits behind the content (the section is an isolated stacking context).
 */
export function SectionDecor({ tone, flip = false }: { tone: Tone; flip?: boolean }) {
  const mirror = flip ? '-scale-x-100' : ''

  if (tone === 'night' || tone === 'deep') {
    return <Aurora adaptive={tone === 'deep'} flip={flip} />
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
    </div>
  )
}

/**
 * Aurora: slow-drifting glows of violet, ember and apricot with a few fine flowing lines.
 * Built from plain gradients (no blur filters), so it stays smooth on phones.
 * adaptive = soft pastel glows on a bright lilac-cream base in light mode, rich glows on deep plum in dark mode.
 * Otherwise it is always dark (for sections that stay dark in both themes).
 */
function Aurora({ adaptive, flip }: { adaptive: boolean; flip: boolean }) {
  const base = adaptive
    ? 'bg-[linear-gradient(160deg,#F6EFFF_0%,#FFF7F0_55%,#FFEEE2_100%)] dark:bg-[linear-gradient(160deg,#1A0A26_0%,#13091D_55%,#1D0B1E_100%)]'
    : 'bg-[linear-gradient(160deg,#17091F_0%,#0F0A18_55%,#1A0B1B_100%)]'
  const glow = adaptive ? 'opacity-60 dark:opacity-100' : 'opacity-100'
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', flip && '-scale-x-100')}>
      <div className={cn('absolute inset-0', base)} />
      {/* drifting glows */}
      <div className={cn('absolute -left-[12%] -top-[30%] h-[85%] w-[60%] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.55),transparent)] will-change-transform', glow)} />
      <div className={cn('absolute -bottom-[35%] -right-[12%] h-[90%] w-[60%] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(255_106_0/0.45),transparent)] will-change-transform', glow)} />
      <div className={cn('absolute -top-[20%] right-[18%] h-[60%] w-[42%] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(255_158_94/0.4),transparent)] will-change-transform', adaptive ? 'opacity-80 dark:opacity-60' : 'opacity-60')} />
      {/* fine flowing lines */}
      <svg className={cn('absolute inset-x-0 top-[8%] h-[70%] w-full', adaptive ? 'opacity-50 dark:opacity-60' : 'opacity-60')} viewBox="0 0 1440 500" preserveAspectRatio="none">
        <defs>
          <linearGradient id="aur-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#7C3AED" stopOpacity="0" />
            <stop offset="0.35" stopColor="#C9B6FF" stopOpacity="0.9" />
            <stop offset="0.7" stopColor="#FF9E5E" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FF6A00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 360C240 300 420 120 720 170C1000 215 1180 330 1440 250" fill="none" stroke="url(#aur-line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M0 410C260 360 470 210 760 240C1030 268 1210 380 1440 320" fill="none" stroke="url(#aur-line)" strokeWidth="1" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
        <path d="M0 300C300 250 460 70 740 110C990 145 1190 260 1440 190" fill="none" stroke="url(#aur-line)" strokeWidth="1" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* soft fade from the section above in dark mode, so there is no hard seam */}
      <div className={cn('absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night to-transparent', adaptive ? 'opacity-0 dark:opacity-100' : 'opacity-70')} />
    </div>
  )
}
