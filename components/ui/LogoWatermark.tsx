import { Mark } from '@/components/brand/Logo'
import { cn } from '@/lib/cn'

/** Large, faint JD mark behind a section's content. Position, size and strength come from className. */
export function LogoWatermark({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute -z-[5] select-none', className)}>
      <Mark title="" className="h-auto w-full text-violet" />
    </div>
  )
}
