# JayDev Stack, version 2

The JayDev Stack website, rebuilt as a fast, installable site that feels like an app on phones.

## Getting started

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, should finish with no errors
npm run lint
```

## Stack

- **Next.js 14** (App Router) with TypeScript. Every page is generated ahead of time.
- **Tailwind CSS**. Colours, type sizes, radii and shadows live in `tailwind.config.ts` and `app/globals.css`.
- **Framer Motion** for all animation. One easing curve lives in `lib/motion.ts`.
- **Fontsource** self-hosted fonts: Plus Jakarta Sans (headings), Inter (body) and Fraunces italic (accent words).
- **simple-icons** for tool and social logos, drawn locally with nothing loaded from a CDN.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero, launch marquee, selected work, services, phones-first band, why clients stay, process, toolkit, FAQ |
| `/work` | Every project with type filters and search, grouped as client websites, products and platforms, and earlier builds |
| `/work/[slug]` | Project story, facts, on-screen showcase, highlights, previous and next project |
| `/services` | The four services with real examples, what's included in every build, ways to work together |
| `/process` | Self-drawing timeline, what helps from the client, plain-English glossary |
| `/about` | Story, values, launches marquee, why clients stay |
| `/contact` | Email, WhatsApp and a project planner that writes the message for the visitor |
| `/offline` | Shown by the service worker when there's no connection |
| 404 | Custom not-found page with site search |

## Editing content

All the words and data live in `content/`. You don't need to touch the components to change copy.

- `content/site.ts` sets the domain, email, WhatsApp number, social links and navigation.
- `content/projects.ts` holds every project. Add a new one by copying an entry, adding its cover to `public/images/work/` and choosing a `group`.
- `content/home.ts` holds the Home page copy, services, process steps and FAQs.
- `content/pages.ts` holds the copy for Work, Services, Process, About and Contact.

**Adding a project:** take a 1600px-wide screenshot of the live site, save it as `.webp` in `public/images/work/`, then add an entry to `projects.ts`. Give it a `homeOrder` number to show it on the Home page (lower numbers come first; about eight looks best). Leave it out to keep a project on the Work page only. If the headline sits on the left of the screenshot, set `coverPosition: 'object-left-top'`.

**Photos for the "What helps us move faster" cards (Process page):** each card in `fromYou` in `content/pages.ts` takes an optional `image`. Save photos at 1200 x 900 as `.webp` in `public/images/photos/`, for example `help-story.webp`, then set `image: '/images/photos/help-story.webp'`. Cards without a photo show an ember rule instead.

**Glossary illustrations:** drawn in code in `components/process/GlossaryArt.tsx`. Each glossary entry in `content/pages.ts` picks one with `art`.

## Brand

Modern Ember palette:

| Name | Hex | Used for |
| --- | --- | --- |
| Deep night | `#0B0A14` | Heroes, dark bands, footer, text |
| Ember | `#FF6A00` | Buttons (with dark text), accents, rules |
| Apricot | `#FF9E5E` | Band background, accent text on dark |
| Cream | `#FFF4EC` | Light sections, text on dark |
| Lilac | `#C9B6FF` | Band background |
| Violet | `#7C3AED` | Accent words on light backgrounds |

Two contrast rules keep things readable:
- **Ember buttons always use dark text.** White text on `#FF6A00` fails accessibility contrast.
- **Orange text is never used on cream.** Light sections use violet accent words, and orange text uses the deeper `#C2410C`.

**Logo (version C):** the open-D JD mark. The source files are `public/brand/` (SVG) and `components/brand/Logo.tsx` (inline). The favicon (`app/icon.svg`) leaves out the `</>` because it can't be drawn clearly that small. To regenerate every icon, run `node scripts/make-brand.mjs`.

## Web app features

- `app/manifest.ts` lets visitors add the site to their home screen, using icons in `public/icons/`.
- `public/sw.js` serves pages network-first with an offline fallback, and caches images and build files. It only registers in production.
- Phones and tablets get the bottom tab bar and full-screen menu. Desktops get the floating island navbar.
- Ctrl K or Cmd K opens site search, which is also available from the search button.

## Deploying to Vercel

1. Replace your old project folder with this one. Keep your `.git` folder if you want your history.
2. Push to GitHub.
3. In Vercel, open **Project, Settings, Build and Deployment** and set the Framework Preset to **Next.js**. If the old Vite settings set **Output Directory** to `dist`, clear it, or the deploy will fail.

## Before launch checklist

- [ ] Connect `jaydevstack.com` in Vercel: **Project, Settings, Domains**, add `jaydevstack.com` and `www.jaydevstack.com`, and set `www` to redirect to the main domain. `SITE_URL` in `content/site.ts` is already `https://jaydevstack.com`.
- [ ] Update the "built by" credit on Kova and any other live project that still says JayDev Studio.
- [ ] Check the **Built with** list on each project in `content/projects.ts`, especially Tatiana Stitches, V4ME, Translode and VONTRAP.
- [ ] Confirm the project groups: Kova, Active Delivery, FluxPay, Full Stackers Mentorship and Translode are under "Products and platforms".
- [ ] Optional: replace `public/images/photos/jaydev-mobile.webp` with a fresh phone screenshot after any big Home page change.
- [ ] After deploying, test "Add to Home Screen" on Android and iPhone.

## Image credits

Photos in `public/images/photos/` are carried over from the previous version of the site. Project covers are screenshots of each live project.
