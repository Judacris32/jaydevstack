import { cn } from '@/lib/cn'

type MarkProps = { className?: string; code?: boolean; title?: string }

/** JayDev mark (logo C). Letters use currentColor; the square and code brackets are always ember. */
export function Mark({ className, code = true, title = 'JayDev Stack' }: MarkProps) {
  return (
    <svg viewBox="240 284 802 632" className={cn('block', className)} role="img" aria-label={title}>
      <rect x="489" y="292" width="108" height="108" fill="#FF6A00" />
      <path
        fill="currentColor"
        d="M489 428H597V735A173 173 0 0 1 424 908A176 176 0 0 1 248 732V720H356V732A68 68 0 0 0 424 800A65 65 0 0 0 489 735Z"
      />
      <path fill="currentColor" d="M625 292H725A308 308 0 0 1 725 908H625V800H725A200 200 0 0 0 725 400H625Z" />
      {code && (
        <g fill="none" stroke="#FF6A00" strokeWidth="20" strokeLinecap="square">
          <path d="M743 566L711 600L743 634" />
          <path d="M793 548L773 652" />
          <path d="M823 566L855 600L823 634" />
        </g>
      )}
    </svg>
  )
}

/** Mark + "JayDev Stack" wordmark. The full stop is the same ember square as the mark. */
export function Lockup({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Mark className={compact ? 'h-7 w-auto' : 'h-8 w-auto'} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.2rem] font-extrabold tracking-[-0.035em]">
          JayDev
          <span aria-hidden className="ml-[2px] inline-block h-[0.24em] w-[0.24em] bg-ember align-baseline" />
        </span>
        {!compact && (
          <span className="mt-[3px] font-display text-[0.6rem] font-bold uppercase tracking-[0.34em] opacity-60">
            Stack
          </span>
        )}
      </span>
    </span>
  )
}
