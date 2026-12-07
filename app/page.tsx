import { Hero } from '@/components/home/Hero'
import { SelectedWork } from '@/components/home/SelectedWork'
import { Services } from '@/components/home/Services'
import { PhoneFirst } from '@/components/home/PhoneFirst'
import { WhyUs } from '@/components/home/WhyUs'
import { Process } from '@/components/home/Process'
import { StackBand } from '@/components/home/StackBand'
import { Faq } from '@/components/home/Faq'
import { EMAIL, SITE_URL, STUDIO, SOCIALS } from '@/content/site'

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: STUDIO.name,
    url: SITE_URL,
    email: EMAIL,
    description: STUDIO.description,
    areaServed: 'Worldwide',
    sameAs: SOCIALS.filter((s) => s.href).map((s) => s.href),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <StackBand />
      <SelectedWork />
      <Services />
      <PhoneFirst />
      <WhyUs />
      <Process />
      <Faq />
    </>
  )
}
