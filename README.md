# softeng Portfolio

Personal portfolio of **Islam Ahmed** (`softeng`), a tech creator and freelance developer.
The site showcases projects, achievements, designs, GitHub repos, and a CV, and gives
visitors several ways to get in touch.

Built with Nuxt 4, Tailwind CSS v4, and shadcn-vue. Goals: fast, polished, accessible,
and easy to theme.

## Features

- Portfolio, project catalog, skills, About, blog, resume, contact, and support pages
- English and Arabic content with RTL support; French interface translations
- Dark/light mode and selectable color themes
- Resume preview, DOCX/TXT export, and print-to-PDF
- Direct email and social contact links (there is no server-backed contact form)
- Localized page metadata, canonical URLs, hreflang, sitemap, robots.txt,
  structured data, and a default Open Graph image
- Node/Nitro server output for self-hosting; the site is not currently deployed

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
| `nuxt-security` | Security headers and CSP |
| `@formkit/auto-animate` | List and layout animations |
| `nuxt-umami` | Privacy-friendly analytics |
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
| `pnpm lint` | Lint the project |
| `pnpm typecheck` | Type-check Nuxt and Vue files |
| `pnpm build` | Production build |
| `pnpm preview` | Preview the production build locally |

## Project Structure

```
.
├── app/
│   ├── components/               # Page and UI components
│   ├── data/                     # Resume and profile image configuration
│   ├── pages/                    # Nuxt routes
│   └── assets/css/
├── content/                      # English and Arabic project/blog content
├── i18n/locales/                 # English, Arabic, and French UI strings
├── public/                       # Static images, favicon, and robots source
├── server/                       # Nitro server routes and plugins
├── nuxt.config.ts
└── package.json
```

## Updating the CV and Resume

Edit `app/data/resume.ts` to update the personal details, experience, projects,
skills, languages, education, and links used by the preview and exports. Replace
the three PNG placeholders in `public/images/profile/`; their shared paths and
intended dimensions are documented in `app/data/profileImages.ts`. The `/resume`
page supports DOCX and TXT downloads, plus printing or saving a PDF from the
browser print dialog.

## Adding shadcn-vue components

```bash
pnpm dlx shadcn-vue@latest add button card badge
```

Components are copied into `app/components/ui/`, so you own and can edit them.

## Theming

- Dark / light mode is handled by `@nuxtjs/color-mode`.
- Color themes are CSS variables defined in `app/assets/css/tailwind.css`, switched with a `data-theme` attribute on the root element.

## Environment Variables

Copy `.env.example` to `.env` for local work. Do not commit `.env` or production
secrets. `NUXT_PUBLIC_SITE_URL` is required for production builds and must be
the final HTTPS origin, such as `https://portfolio.example` (no path).

Umami analytics stays disabled until both `NUXT_UMAMI_ID` and `NUXT_UMAMI_HOST`
are configured.

## Deploying on a Hetzner VPS

The app uses Nuxt's Node server output; do not deploy it as a static-only site.
Use a supported Node.js LTS release and run the generated Nitro server behind
Caddy or Nginx. Build with the production domain set, because canonical and
sitemap URLs are generated from it:

```bash
pnpm install --frozen-lockfile
NUXT_PUBLIC_SITE_URL=https://your-domain.example pnpm build
```

Run the app as a non-root service account, bound to localhost:

```bash
HOST=127.0.0.1 PORT=3000 NODE_ENV=production node .output/server/index.mjs
```

For a persistent server, use systemd with an environment file readable only by
the service account. Set `HOST=127.0.0.1`, `PORT=3000`, and
`NUXT_PUBLIC_SITE_URL=https://your-domain.example` there as well. Keep the
application directory and `shield/` storage writable by that account. Configure
your reverse proxy for the domain and forward HTTPS traffic to `127.0.0.1:3000`;
for example, a Caddy site block can use `reverse_proxy 127.0.0.1:3000`.

Before launch:

- Point the domain's DNS records to the VPS and allow SSH, HTTP, and HTTPS in
  the firewall.
- Configure automatic TLS at the reverse proxy; do not expose the Node port
  directly to the internet.
- Build after setting the production origin; rebuild if the domain changes.
- Confirm `/robots.txt`, `/sitemap.xml`, localized pages, and resume downloads
  from the public domain.
- Add the site to Google Search Console and Bing Webmaster Tools, then submit
  the sitemap.
- Review the published project details and replace any sample imagery or
  unfinished personal details before launch.

The contact page currently opens the visitor's email client. No form/email API
or bot-protection integration is installed; add one only if you later build a
server-backed contact form.

The support page only links to secure HTTPS payment pages. Card details and banking
credentials must stay with the payment provider; do not put them in site configuration.

## Contact

- Email: softeng.islam@gmail.com
- GitHub: [SoftEng-Islam](https://github.com/SoftEng-Islam)

## License

To be decided.
