import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/PageHero'
import { WorkBrowser } from '@/components/work/WorkBrowser'
import { pageHeroes } from '@/content/pages'

export const metadata: Metadata = {
  title: 'Work',
  description: 'Client websites, products and earlier builds by JayDev Stack. Every project is live, so open it on your phone and judge it yourself.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  const h = pageHeroes.work
  return (
    <>
      <PageHero kicker={h.kicker} title={h.title} accent={h.accent} text={h.text} image={h.image} crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />
      <WorkBrowser />
    </>
  )
}
