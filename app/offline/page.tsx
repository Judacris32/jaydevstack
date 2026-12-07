import type { Metadata } from 'next'
import { WifiOff } from 'lucide-react'
import { Container } from '@/components/ui/primitives'
import { Accent } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = { title: 'Offline', robots: { index: false } }

export default function OfflinePage() {
  return (
    <section className="flex min-h-[100svh] items-center bg-night text-cream">
      <Container className="flex flex-col items-center py-40 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-white/10">
          <WifiOff className="h-7 w-7 text-apricot" />
        </span>
        <h1 className="mt-8 text-h1 text-balance">
          You&rsquo;re <Accent variant="glow">offline</Accent> right now
        </h1>
        <p className="mt-5 max-w-md text-lead text-cream/70">Pages you have already visited still work. Reconnect to see everything else.</p>
        <div className="mt-9">
          <Button href="/">Try the home page</Button>
        </div>
      </Container>
    </section>
  )
}
