// Brand details used across the site. Change them here and every page updates.

// The live domain. Used for page links, the sitemap and share previews.
export const SITE_URL = 'https://jaydevstack.com'

export const STUDIO = {
  name: 'JayDev Stack',
  shortName: 'JayDev',
  tagline: 'Websites and web apps that win you clients',
  description:
    'JayDev Stack designs and builds premium websites, online stores and web apps for founders, brands and professionals. Made for phones first, built to perform anywhere.',
}

export const EMAIL = 'Judacrisjudedev@gmail.com'

// International format, digits only (234 + number without the leading 0).
export const WHATSAPP_NUMBER = '2348071472490'
export const WHATSAPP_DISPLAY = '+234 807 147 2490'
export const DEFAULT_WHATSAPP_MESSAGE = "Hi JayDev, I'd like to talk about a project."

export const whatsappLink = (message: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

// Only links with a URL are shown. Paste your profile links into href when ready.
export const SOCIALS: { label: 'LinkedIn' | 'X' | 'Instagram'; href: string; handle: string }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jude-iyelumi-558a21241', handle: 'Jude Iyelumi' },
  { label: 'Instagram', href: 'https://www.instagram.com/judacris_jude', handle: '@judacris_jude' },
  { label: 'X', href: 'https://x.com/judacris_jude', handle: '@judacris_jude' },
]

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
] as const
