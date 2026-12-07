import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/content/projects'
import { cn } from '@/lib/cn'

/** Photo-led project card: cover in a browser frame, title with an accent bar, short summary, two links. */
export function ProjectCard({
  project,
  className,
  priority,
  fixedHeight,
}: {
  project: Project
  className?: string
  priority?: boolean
  fixedHeight?: boolean
}) {
  return (
    <article className={cn('group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border hairline bg-card shadow-card transition-shadow duration-500 hover:shadow-lift', className)}>
      <Link href={`/work/${project.slug}`} className="relative block p-2.5 pb-0" aria-label={`${project.title} case study`}>
        <div className="overflow-hidden rounded-[1.25rem] bg-night">
          <div className="flex h-7 items-center gap-1.5 bg-night-2 px-3">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2 h-3.5 flex-1 truncate rounded-full bg-white/[0.06] px-2 text-[9px] leading-[14px] text-white/40">
              {project.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
            </span>
          </div>
          <div className={cn('relative overflow-hidden', fixedHeight ? 'aspect-[16/10] lg:aspect-auto lg:h-[clamp(260px,25vw,340px)]' : 'aspect-[16/10]')}>
            <Image
              src={project.cover}
              alt={`${project.title} website`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 88vw"
              className={cn('object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]', project.coverPosition ?? 'object-top')}
            />
          </div>
        </div>
        <span className="absolute left-5 top-11 rounded-full bg-night/75 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-md">
          {project.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5 md:px-6 md:pb-6">
        <div className="flex items-center gap-3">
          <span aria-hidden className="h-6 w-1.5 rounded-full" style={{ background: project.accent }} />
          <h3 className="text-h3">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
        </div>
        <p className="mt-1 line-clamp-1 pl-[18px] text-sm text-muted">{project.kind}</p>
        <p className="mt-4 line-clamp-3 text-[0.97rem] leading-relaxed text-muted text-pretty">{project.summary}</p>
        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="font-display text-sm font-bold">Read the story</span>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full border hairline px-4 font-display text-sm font-bold transition-colors duration-500 hover:border-violet hover:bg-violet hover:text-cream"
          >
            Live site <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  )
}
