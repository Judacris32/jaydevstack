import Image from 'next/image'
import { Container } from '@/components/ui/primitives'
import { Accent } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { SearchButton } from '@/components/layout/SearchButton'

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-night text-cream">
      <Image src="/images/photos/hero-dark.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/85" />
      <div aria-hidden className="absolute -bottom-32 left-1/2 -z-10 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-ember/30 blur-[110px]" />
      <Container className="flex flex-col items-center py-40 text-center">
        <p className="kicker text-apricot">Page not found</p>
        <h1 className="mt-6 text-h1 text-balance">
          This page took a <Accent variant="glow">wrong</Accent> turn
        </h1>
        <p className="mt-5 max-w-lg text-lead text-cream/70">The link may be old, or the page has moved. Search for what you need, or head back home.</p>
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button href="/" className="w-full sm:w-auto">
            Back to home
          </Button>
          <SearchButton />
        </div>
      </Container>
    </section>
  )
}
