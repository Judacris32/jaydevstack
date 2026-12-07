// Copy for the inner pages. Edit words here, not in components.
import type { GlossaryArtKind } from '@/components/process/GlossaryArt'

export const pageHeroes = {
  work: {
    kicker: 'The work',
    title: ['Websites people', 'actually use'],
    accent: 'use',
    text: 'Client sites, products and earlier builds. Every one of them is live, so open it on your phone and judge it yourself.',
    image: '/images/photos/work.webp',
  },
  services: {
    kicker: 'Services',
    title: ['Design and build,', 'under one roof'],
    accent: 'roof',
    text: 'One accountable team taking your website, store or web app from the first sketch to a live link on your own domain.',
    image: '/images/photos/services.webp',
  },
  process: {
    kicker: 'How we work',
    title: ['A clear path from', 'idea to launch'],
    accent: 'launch',
    text: 'The same four steps on every project, with preview links along the way, so you always know what is happening and what comes next.',
    image: '/images/photos/design.webp',
  },
  about: {
    kicker: 'About JayDev Stack',
    title: ['Built on craft,', 'made to perform'],
    accent: 'craft',
    text: 'A design and development company for founders, brands and professionals who expect work that looks premium, performs on every phone and holds up for years.',
    image: '/images/photos/direct-communication.webp',
  },
  contact: {
    kicker: 'Contact',
    title: ['Let’s build', 'something good'],
    accent: 'good',
    text: 'Tell us what you have in mind, in as many or as few words as you like. You’ll get a reply with honest next steps.',
    image: '/images/photos/contact.webp',
  },
}

// ── Services page ────────────────────────────────────────────────────
export const serviceDetails = [
  {
    slug: 'personal-brand',
    title: 'Personal brand sites',
    lead: 'For professionals, artists, researchers and creatives who need to be found, trusted and hired.',
    text: 'Your site should make the case for you while you are busy doing the work. We shape your story, organise your proof and design every page around the one action that matters, whether that is a booking, an interview or a collaboration.',
    includes: ['Story-led home page', 'Case studies, credits or publications', 'Press, awards and recognition', 'Contact routes that suit how you work'],
    examples: ['rosemary-kitinang-ndo', 'abimbola-adedeji', 'opeyemi-obasuyi'],
    image: '/images/work/abimbola.webp',
  },
  {
    slug: 'business',
    title: 'Business websites',
    lead: 'For clinics, studios, agencies and service businesses that run on enquiries and bookings.',
    text: 'We build sites that answer the questions customers actually ask: what you offer, what it costs, where you are and how to book. WhatsApp, booking forms and clear service pages do the selling, even after hours.',
    includes: ['Service and price pages', 'Booking or enquiry forms', 'WhatsApp chat on every page', 'Location, hours and FAQs'],
    examples: ['sknn-lab', 'tatiana-stitches', 'translode-logistics'],
    image: '/images/work/sknn-lab.webp',
  },
  {
    slug: 'ecommerce',
    title: 'Online stores',
    lead: 'For brands that want browsing to feel easy and buying to feel safe.',
    text: 'From the first product photo to the order confirmation, every step is designed to build confidence. We set up catalogues, filters, carts and checkout, and add WhatsApp ordering where your customers prefer it.',
    includes: ['Catalogue, filters and search', 'Product pages that sell', 'Cart, wishlist and checkout', 'WhatsApp ordering option'],
    examples: ['viosh-scents-hub', 'noir'],
    image: '/images/work/viosh.webp',
  },
  {
    slug: 'web-apps',
    title: 'Web apps and platforms',
    lead: 'For founders building dashboards, marketplaces, fintech tools and MVPs.',
    text: 'Products need more than nice screens. We design the flows, build the interface and wire up accounts, data and admin tools, so you can put something real in front of users, partners or investors.',
    includes: ['App-like mobile layouts', 'Accounts and dashboards', 'Admin and back-office tools', 'Databases and integrations'],
    examples: ['fluxpay', 'active-delivery', 'full-stackers-mentorship'],
    image: '/images/work/fluxpay.webp',
  },
]

export const everyBuild = [
  { title: 'Designed on phones first', icon: 'smartphone', text: 'Layouts start on a small screen and scale up, never the other way round.' },
  { title: 'Fast to load', icon: 'zap', text: 'Optimised images, modern formats and lean code for quick first loads.' },
  { title: 'Ready for Google', icon: 'search', text: 'Page titles, descriptions, share previews and a sitemap set up for you.' },
  { title: 'Smooth motion', icon: 'sparkles', text: 'Considered animation that guides the eye without slowing anyone down.' },
  { title: 'Light and dark modes', icon: 'sunmoon', text: 'Where it suits the brand, visitors can pick the look they prefer.' },
  { title: 'Accessible', icon: 'accessibility', text: 'Readable contrast, keyboard support and clear labels for every visitor.' },
  { title: 'Your own domain', icon: 'globe', text: 'Deployed on your domain with secure HTTPS, ready to share.' },
  { title: 'Easy to update', icon: 'pen', text: 'Content is kept separate from the code, so changes stay simple.' },
]

export const engagements = [
  {
    title: 'New build',
    text: 'A new website, store or web app, designed and built from scratch around your goals.',
    points: ['Discovery call', 'Design direction', 'Full build and launch'],
  },
  {
    title: 'Redesign',
    text: 'Your current site, rethought. Same goals, sharper design, faster pages and better results.',
    points: ['Review of what you have', 'New design system', 'Rebuild and migration'],
  },
  {
    title: 'Ongoing support',
    text: 'For sites that keep growing: new pages, features, fixes and improvements after launch.',
    points: ['Updates and fixes', 'New features', 'Performance checks'],
  },
]

// ── Process page ─────────────────────────────────────────────────────
export const processSteps = [
  {
    title: 'Talk',
    lead: 'Getting clear before anything is designed.',
    text: 'We start with a proper conversation about what the site needs to do, who it is for and what success looks like. You share what you have, from logos and photos to the sites you love and the ones you don’t.',
    youGet: ['A clear scope in writing', 'A timeline with milestones', 'A quote with no surprises'],
    image: '/images/photos/discovery.webp',
  },
  {
    title: 'Design',
    lead: 'Something real to react to, early.',
    text: 'The look, the pages and the key screens take shape first. You see a direction for colour, type and layout, and we refine it together until it feels unmistakably yours.',
    youGet: ['A colour and type direction', 'Key page designs', 'Room for honest feedback'],
    image: '/images/photos/design.webp',
  },
  {
    title: 'Build',
    lead: 'Development in visible stages.',
    text: 'The site is built in stages, and you get preview links as features land. Click around on your own phone, share it with your team and tell us what you think while changes are still easy.',
    youGet: ['Preview links as it grows', 'Checks on real phones', 'Regular progress updates'],
    image: '/images/photos/build.webp',
  },
  {
    title: 'Launch',
    lead: 'Live, checked and handed over.',
    text: 'Your site goes live on your own domain with secure HTTPS, search basics and share previews in place. You get a walkthrough of how everything works and support for what comes next.',
    youGet: ['Launch on your domain', 'A walkthrough of the site', 'Support after launch'],
    image: '/images/photos/launch.webp',
  },
]

// Add a photo to any card by setting image, e.g. image: '/images/photos/help-story.webp'.
// Cards without an image show the ember rule instead. Suggested size 1200 x 900, .webp.
export const fromYou: { title: string; text: string; image?: string }[] = [
  { title: 'Your story', image: '/images/photos/help-story.webp', text: 'Who you are, what you do and who you do it for. A voice note is fine.' },
  { title: 'Photos and logos', image: '/images/photos/help-photos.webp', text: 'Real photos of you, your team or your work make the biggest difference.' },
  { title: 'Sites you like', image: '/images/photos/help-sites.webp', text: 'A few links to sites you love, and any you really don’t.' },
  { title: 'Quick feedback', image: '/images/photos/help-feedback.webp', text: 'Short, honest replies on previews keep the project moving.' },
]

export const glossary: { term: string; art: GlossaryArtKind; text: string }[] = [
  { term: 'Domain', art: 'domain', text: 'Your address on the internet, like yourname.com. You own it and renew it yearly.' },
  { term: 'Hosting', art: 'hosting', text: 'Where your site lives so people can visit it. Modern hosting is fast and often low cost.' },
  { term: 'Responsive', art: 'responsive', text: 'A site that rearranges itself to fit any screen, from a small phone to a wide monitor.' },
  { term: 'SEO', art: 'seo', text: 'Search engine optimisation. Setting up your site so Google understands it and can show it.' },
  { term: 'Preview link', art: 'preview', text: 'A private web address where you can try the site before it goes live.' },
  { term: 'Web app', art: 'webapp', text: 'A website that works like an app, with accounts, data and actions, not just pages to read.' },
  { term: 'Installable site', art: 'install', text: 'A site visitors can add to their home screen and open full screen, like an app.' },
  { term: 'Deployment', art: 'deploy', text: 'Publishing the latest version of your site so visitors see the changes.' },
]

// ── About page ───────────────────────────────────────────────────────
export const about = {
  quote: 'The people making the decisions should stay close to the people doing the work.',
  story: [
    'JayDev exists to offer a more direct way to build for the web. Founded and led by a hands-on designer and developer, JayDev carries each project from the first conversation through to launch: shaping the plan, designing the experience, building it and preparing it for real visitors.',
    'That way of working keeps the person who understands your goals close to every decision. Communication stays clear, feedback becomes progress quickly, and the important details don’t get lost between teams or hand-offs.',
    'The clients so far include researchers, project managers, film crew, musicians, clinics, retailers and founders around the world. Different industries, the same standard: work that looks premium, works on every phone and is honest about what it is.',
  ],
  values: [
    { title: 'Craft over shortcuts', text: 'The visible moments and the invisible details get the same attention, from the interface to performance and edge cases.' },
    { title: 'Honesty first', text: 'If something isn’t realistic for the budget or timeline, you hear it at the start, not at the deadline.' },
    { title: 'Show, don’t tell', text: 'Preview links as features land, so you judge the work for yourself rather than taking anyone’s word for it.' },
    { title: 'Built to last', text: 'The goal is not just a handover. It is a site that is stable today and ready for the improvements that follow.' },
  ],
  photo: '/images/photos/founder-photo.webp',
}

// ── Contact page and project planner ────────────────────────────────
export const planner = {
  types: ['Personal brand site', 'Business website', 'Online store', 'Web app or platform', 'Redesign', 'Not sure yet'],
  features: ['Booking or enquiries', 'WhatsApp chat', 'Online payments', 'Blog or news', 'Accounts and logins', 'Admin dashboard', 'Light and dark modes', 'Multiple languages'],
  timing: ['As soon as possible', 'In the next month', 'In two to three months', 'Just exploring'],
}

export const nextSteps = [
  { title: 'You send a message', text: 'WhatsApp, email or the planner on this page. A few lines is plenty.' },
  { title: 'We have a quick call', text: 'A short chat to understand what you need and answer your questions.' },
  { title: 'You get a clear plan', text: 'Scope, timeline and quote in writing, so you can decide with no pressure.' },
]
