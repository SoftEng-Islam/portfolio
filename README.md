# softeng Portfolio

Personal portfolio of **Islam Ahmed** (`softeng`), a tech creator and freelance developer.
The site showcases projects, achievements, designs, GitHub repos, and a CV, and gives
visitors several ways to get in touch.

Built with Nuxt 4, Tailwind CSS v4, and shadcn-vue. Goals: fast, polished, accessible,
and easy to theme.

## Features

- [ ] Home page with introduction and a "Why me / what I promise" section
- [ ] Projects, achievements, designs, and GitHub repos showcase
- [ ] Social media links
- [ ] Dark / light mode plus selectable color themes
- [ ] CV page with PDF and other format downloads
- [ ] Contact form that emails me (spam-protected)
- [ ] WhatsApp and Telegram contact links
- [x] Support page and homepage options for InstaPay, cards, and creator platforms
- [ ] Arabic and English (RTL support)
- [ ] SEO, sitemap, and Open Graph images
- [ ] Deployment on a custom `.com` domain

## Tech Stack

| Area | Tool |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) (minimal template) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite` |
| Components | [shadcn-vue](https://www.shadcn-vue.com) via `shadcn-nuxt` |
| Package manager | pnpm |
| Dev environment | [devenv](https://devenv.sh) + direnv (Nix) |

### Nuxt modules

| Module | Purpose |
|---|---|
| `@nuxt/icon` | Iconify icons |
| `@nuxt/fonts` | Web font optimization |
| `@nuxt/image` | Image optimization |
| `@nuxt/content` | Markdown / data content (blog, project data) |
| `@nuxt/eslint` | Linting |
| `@nuxt/hints`, `@nuxt/a11y` | Dev-time performance and accessibility feedback |
| `@nuxtjs/color-mode` | Dark / light mode |
| `@nuxtjs/seo` | SEO bundle (sitemap, robots, OG images, schema.org, AI discoverability) |
| `@nuxtjs/i18n` | Internationalization |
| `@vueuse/nuxt` | Vue composables |
| `shadcn-nuxt` | shadcn-vue integration |
| `nuxt-resend` | Sending contact form emails |
| `@nuxtjs/turnstile` | Cloudflare Turnstile spam protection |
| `nuxt-api-shield` | Rate limiting for API routes |
| `nuxt-security` | Security headers and CSP |
| `@formkit/auto-animate` | List and layout animations |
| `nuxt-umami` | Privacy-friendly analytics |
| `nuxt-qrcode` | QR codes (support and contact sections) |
| `nuxt-vitalizer` | LCP improvements |
| `nuxt-calendly` | Booking calls |
| `nuxt-marquee` | Scrolling logo strips |
| `@vite-pwa/nuxt` | PWA support |
| `@jasy/nuxt` | PDF generation from Vue components (beta) |

Modules not in the installer list can be added later:

```bash
pnpm dlx nuxt module add <module-name>
```

## Getting Started

### Prerequisites

- Node.js and pnpm
- Optional: [devenv](https://devenv.sh) and direnv, which load the dev shell automatically when you enter the folder

### Install and run

```bash
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:3000`.

### Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm generate` | Pre-render the site statically |
| `pnpm preview` | Preview the production build locally |

## Project Structure

```
.
├── app/
│   ├── assets/css/tailwind.css   # Tailwind entry + shadcn theme variables
│   ├── components/ui/            # shadcn-vue components (added with the CLI)
│   └── app.vue
├── public/                       # Static files (portrait images, favicon, etc.)
├── components.json               # shadcn-vue configuration
├── nuxt.config.ts
└── package.json
```

Planned additions: `app/pages/`, `i18n/locales/` (`en.json`, `ar.json`), `server/api/` (contact endpoint), and a `content/` folder.

## Updating the CV and Resume

Edit `app/data/resume.ts` to update the personal details, experience, projects,
skills, languages, education, and links used by the preview and exports. To
include a portrait, set `profile.photo` to a local PNG or JPEG path under
`public/` (for example, `/images/islam-ahmed.jpg`). The `/resume` page supports
DOCX and TXT downloads, plus printing or saving a PDF from the browser print
dialog.

## Adding shadcn-vue components

```bash
pnpm dlx shadcn-vue@latest add button card badge
```

Components are copied into `app/components/ui/`, so you own and can edit them.

## Theming

- Dark / light mode is handled by `@nuxtjs/color-mode`.
- Color themes are CSS variables defined in `app/assets/css/tailwind.css`, switched with a `data-theme` attribute on the root element.

## Environment Variables

Create a `.env` file (never commit it). Variable names for each module should be confirmed in that module's docs.

```bash
# Cloudflare Turnstile
NUXT_PUBLIC_TURNSTILE_SITE_KEY=
# Optional public support links; leave blank until ready to accept contributions
NUXT_PUBLIC_SUPPORT_INSTAPAY_URL=
NUXT_PUBLIC_SUPPORT_CARD_CHECKOUT_URL=
NUXT_PUBLIC_SUPPORT_BUY_ME_A_COFFEE_URL=
NUXT_PUBLIC_SUPPORT_KO_FI_URL=
NUXT_PUBLIC_SUPPORT_GITHUB_SPONSORS_URL=
NUXT_PUBLIC_SUPPORT_PATREON_URL=
# Turnstile secret key, Resend API key, and Umami id/host:
# see each module's documentation for the exact names
```

## Deployment

Target: a custom `.com` domain. The contact form needs a server runtime (API route), so choose a host that supports Nitro server routes (for example Cloudflare, Netlify, or Vercel) rather than a purely static host.

Before launch:

- [ ] Set `site.url` and `site.name` in `nuxt.config.ts`
- [ ] Set `defaultLocale` and `locales` for i18n
- [ ] Switch `nuxt-api-shield` storage from `fs` to a driver supported by the host
- [ ] Configure Umami `id` and `host`
- [ ] Add Turnstile and email provider keys on the host
- [ ] Add public support-page links you use to the host environment
- [ ] Check Lighthouse and accessibility scores

The support page only links to secure HTTPS payment pages. Card details and banking
credentials must stay with the payment provider; do not put them in site configuration.

## Contact

- Email: softeng.islam@gmail.com
- GitHub: [SoftEng-Islam](https://github.com/SoftEng-Islam)

## License

To be decided.
