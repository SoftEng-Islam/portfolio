# Portfolio Design Fixes and Section Content

Prepared for Islam Ahmed (softeng). Based on your Figma file "Softeng.Islam" (Desktop → Home, 2000px). Purple is the main color. Everything here is software only.

## 1. Decisions locked in

- **Main color:** purple. Gold stays as a small highlight color only (status dot, stat icons).
- **Positioning:** software only, freelance first. No hardware or electronics anywhere.
- **Location removed.** Your design shows your city in the contact strip. I removed it because you prefer brand copy without your location.
- **Raw phone number removed.** Public numbers get scraped for spam. Use WhatsApp and Telegram buttons plus a form.
- **Plain English.** Short sentences and common words. This is easier for clients to read and easier for you to maintain in two languages.
- **Dark is the default theme**, with a full Light version.
- **Languages:** English and Arabic (RTL).

Numbers and claims I could not verify are marked in \[brackets\]. Change them to what is true.

## 2. Colors: Figma variables and shadcn tokens

Create one variable collection called **Theme** with two modes, **Dark** and **Light**. Names match shadcn-vue, so they map straight to CSS variables.

| Variable | Dark | Light | Use |
| --- | --- | --- | --- |
| background | #070a11 | #f7f8fb | Page |
| card | #0d111b | #ffffff | Sections, cards |
| border | white at 8% | #070a11 at 10% | Lines, outlines |
| foreground | #f0f0f0 | #0b0f19 | Main text |
| muted-foreground | #8c8c8c | #5b6272 | Secondary text |
| primary | #7f77dd | #5b4fd0 | Buttons, links, active nav |
| primary-foreground | #070a11 | #ffffff | Text on primary |
| highlight | #ef9f27 | #b45309 | Small details only |

**Contrast checked (WCAG AA needs 4.5:1 for normal text):**

- Dark: dark text on purple button 5.27:1. Purple text on page 5.27:1. Muted text 5.89:1.
- Light: white on purple button 6.04:1. Purple text on page 5.69:1. Muted text 5.76:1.

**Rename your "Accent" variable to "highlight".** In shadcn, "accent" means a hover background, so the name would clash in code.

**Remove from the file:**

- The green, pink, and blue circles in the stats strip. Use a purple tint instead.
- The yellow and purple gradients on the theme and style buttons. Use one icon-button style.
- The gray gradient on your name and role text. Use flat foreground and muted colors.
- The purple to black gradient on buttons. Use a flat purple fill.
- \#737373 text. It is only 4.18:1 on your background. Use muted-foreground.

Bind every fill and stroke to a variable. Right now only 52 of 133 paints use them.

**Color themes (later):** purple is the default. Add blue, emerald, rose, and gold as presets that only change primary and primary-foreground.

## 3. Typography

**Fonts:** Inter (or Geist) for English, IBM Plex Sans Arabic for Arabic, JetBrains Mono for small labels.

| Style | Size | Weight | Line height | Use |
| --- | --- | --- | --- | --- |
| Display | 72 | Bold | 110% | Hero title |
| H2 | 48 | Bold | 120% | Section titles |
| H3 | 32 | SemiBold | 125% | Card titles, sub-sections |
| Lead | 24 | Regular | 150% | Hero text, section intros |
| Body | 20 | Regular | 150% | Paragraphs |
| Small | 16 | Regular | 150% | Captions, tags |
| Label | 14 | Mono, uppercase, +8% spacing | 140% | Eyebrows like ABOUT ME |

Rules:

- Hero text goes from 40px to **24px Lead in muted-foreground**. This also fixes the contrast problem.
- Every eyebrow uses the **same Label style**. Yours range from 20px to 40px today.
- Titles use -2% letter spacing. Paragraphs use 150% line height (your file uses 100% on almost everything).
- Create these as **Figma text styles**, not loose text.

## 4. Components and spacing

- **Spacing:** 8px steps only (8, 16, 24, 32, 48, 64, 96, 128). Section padding 128px top and bottom. Content width 1800px at x=100, with the same left edge in **every** section (yours drift between x=84, 100, and 164).
- **Buttons:** three heights only, Large 64, Medium 48, Small 40. Fully rounded. Variants: primary (filled purple), secondary (outline), ghost (text). Build them as one component with variants.
- **Cards:** radius 20, card fill, 1px border, 32px padding.
- **Badge / eyebrow:** purple at 10% fill, purple text, Label style.
- **Stat item:** purple-tint circle with an icon, big number (H3), label (Small).
- **Auto layout everywhere.** Only 5 of 72 frames use it today. Remove spaces typed at the start of text ("  Download CV") and use gap instead.
- **Banner:** exactly 2000px wide (it is 2075 now). Purple dotted wave, bottom fade into the page color, and the avatar overlapping the bottom-start corner. Keep that corner empty.

## 5. Home page: order and copy

Order: Header, Banner + profile, Hero, Stats, About, Skills, Why me, How I work, Featured projects, Highlights, Support, Contact, Footer. The Home frame grows past 6440px. That is fine.

### 5.1 Header

Avatar (56px), name, and role on the left. Links: **Home, About, Skills, Projects, Blog, Contact**. Right side: theme switch, color-style button, **Download CV**. Use one role line everywhere: **Web developer & UI/UX designer**. Your header says "Software Developer" today.

### 5.2 Hero

- Pill with a pulsing highlight dot: **Available for freelance projects**
- Eyebrow: Hello, I'm
- Title: **Islam Ahmed. Web developer & UI/UX designer.**
- Text: I design and build fast, clean websites with Vue and Nuxt. I'm open for freelance projects.
- Buttons: **Get in touch** (primary), **See my work** (secondary)
- Social row: GitHub, LinkedIn, X, Telegram, WhatsApp

### 5.3 Stats

**8+** Years of experience, **6+** Projects completed, **12+** Technologies. \[Confirm all three. Your hero says "since 2015" and your stats say "8+ years". Those do not agree, so I used 8+ and removed "since 2015".\] The 12 matches the 12 icons in your file.

### 5.4 About

- Eyebrow: ABOUT ME
- Title: **I turn ideas into clean, working websites**
- Text: With 8+ years in web development and UI/UX, I help businesses and individuals bring their ideas to life with clean, fast, easy-to-use websites.
- Text: I work with Vue and Nuxt and design in Figma. I like tinkering with my own NixOS setup and writing small scripts that save time. I also write about what I learn.
- Button: Learn more about me (goes to the CV page)

### 5.5 Skills

The nav already links to this section, but it does not exist yet. Move the icon row out of About and group it.

- **Frontend:** Vue 3, Nuxt, TypeScript, Tailwind CSS, shadcn-vue
- **Data and APIs:** SQLite, Drizzle ORM, MongoDB, Firebase, Postman
- **Design:** Figma, UI/UX design, responsive layouts
- **Tools:** Git and GitHub, Zed, NixOS, shell scripting

### 5.6 Why me and what I promise

- Eyebrow: WHY ME
- Title: **What you can expect from me**

Five cards, each with an icon, a short title, and two lines:

1. **You see the design first.** You approve the design in Figma before I write any code. Changes are fast and cheap at that stage.
2. **A clear plan, no surprises.** A written scope, milestones, and a fixed number of review rounds before we start.
3. **Fast and accessible.** I test speed and accessibility before every launch.
4. **Clear updates.** You get a private preview link and a short update at each milestone. I reply within \[24 hours\].
5. **Support after launch.** You get a short guide and a \[30-day\] support window.

Edit these so you can keep every one. A promise you break costs more than one you never made.

### 5.7 How I work

Eight steps in two rows of four (the diagram from our chat). Client moments in gray, my work in purple.

1. **Request:** you send a brief.
2. **Discovery:** we agree on goals and scope.
3. **Proposal:** a written quote, plan, and milestones.
4. **Design:** Figma screens with review rounds.
5. **Build:** Nuxt, Tailwind, shadcn-vue, on a preview link.
6. **Launch:** testing, domain, deploy.
7. **Handover:** guide, access, support window.
8. **Happy client:** feedback and repeat work.

### 5.8 Featured projects

Your three cards (E-Commerce Platform, Task Management App, Restaurant e-commerce) look like placeholders, and one description reads like an image prompt. Replace them with real work, and keep a card from your old set only if it is real.

| Project | One line | Tags |
| --- | --- | --- |
| **OpenQuery** | My blog and notes platform, built with Nuxt 4. English and Arabic (RTL) support is planned. | Nuxt 4, Tailwind v4, i18n, SQLite |
| **nixxin** | My NixOS setup as one flake that works for many users and machines. Strict checks stop broken settings before they apply. | Nix, NixOS, Hyprland, Home Manager |
| **AV1 batch encoder** | A shell script that re-encodes a folder of videos to AV1. It keeps the original if the new file is not smaller, and trashes the source only after a verified success. | Bash, SVT-AV1 |
| **Course generator** | A script that built a 165-file Markdown course with correct frontmatter and URL-safe names for Nuxt Content. | Bash, Nuxt Content |

- Each card: screenshot (or a terminal/diagram image), title, one line, tags, **View project** and **Source** buttons.
- Four cards means four pagination dots. Your file shows three cards and four dots.
- Eyebrow: FEATURED PROJECTS (Label style, not 40px). Title: **Some of my recent work**.
- Add a **See all projects** button.

### 5.9 Highlights and timeline

- Eyebrow: HIGHLIGHTS
- Title: **Proof of the work**
- Four short items: the nixxin flake and its strict schema checks, OpenQuery as a Nuxt 4 platform, the AV1 batch encoder, and the generated Nuxt Content course.
- GitHub strip: public repos and recent commits, pulled from the GitHub API at build time. Use real numbers only.
- Timeline (this backs up "8+ years"): \[Year\] first web project, \[Year\] first paid project, \[Year\] started freelancing, 2026 this portfolio and OpenQuery.

### 5.10 Support me

Small, on a card, away from the contact section so it does not look like begging.

- Title: **Support my work**
- Text: I share my NixOS config, tools, and articles for free. If something helped you, you can support me.
- Buttons: \[GitHub Sponsors\], \[Buy Me a Coffee or Ko-fi\], \[a local option\]
- QR code for the preferred option

### 5.11 Contact

- Eyebrow: CONTACT
- Title: **Let's work together**
- Text: I'm available for freelance work. Tell me about your project and I'll reply within \[24 hours\].
- Form: name, email, project type (website, web app, redesign, other), message, spam check. A "Send" button.
- Quick channels: **Email** (softeng.islam@gmail.com), **Telegram** (@\[handle\]), **WhatsApp** (button that opens a chat), **GitHub**, **LinkedIn**, **X**.
- Removed: the city and the raw phone number.

### 5.12 Footer

**© 2026 Islam Ahmed. All rights reserved.** (your file says 2024). Add the main nav links, social icons, a language switch (EN / AR), and a back-to-top button.

## 6. Other pages

**CV (/cv):** header with name, title, and links. Then a 3-line summary, skills, experience \[fill in\], projects (the four above), education \[fill in\], and languages (Arabic, English). Download buttons: **PDF, DOCX, Markdown**. Add a print style so it looks right when printed.

**Projects (/projects):** grid with filters (All, Web, Tools, Automation). Each project page: Problem, What I built, Result, Stack, Links.

**Blog (/blog):** list with tags and reading time, written in Markdown.

## 7. Text fixes found in your file

| Where | Problem | Fix |
| --- | --- | --- |
| Hero | "since 2015" vs "8+ years" | Use one number you can prove |
| Hero vs contact | "looking for full-time jobs" vs "available for freelance" | Freelance only |
| Header vs hero | Two different job titles | One title |
| Stats | "16+ Technologies" but 12 icons | Change to 12+ |
| Stats | Text sizes 40 / 36 / 20 | One Small style |
| Project cards | Placeholder text, three cards with four dots | Real projects |
| Footer | 2024, no © | © 2026 (use the current year in code) |
| Social | "Twitter" | X |
| Contact | City and raw phone number | Remove both |
| Text layers | Spaces typed at the start | Use auto layout gap |
| Banner | 2075px wide in a 2000px frame | 2000px |
| Tech icons | One unnamed "image 2" layer | Name it |

## 8. Mobile (390px) and RTL

- Nav becomes a menu sheet. Hero stacks: pill, title (36 to 40px), text, buttons full width.
- Stats become a 3-item row or a vertical list. Projects become a swipeable carousel. Skills become 2 columns.
- Banner height 200 to 240px. Avatar 72px.
- Keep the "Mobile Wireframe" page, but delete the iPhone template frames. Draw Home at 390 and a tablet frame at 768.
- **Arabic (RTL):** mirror the layout. The avatar moves to the right. Use start and end alignment in Figma, not left and right, so one design serves both directions. Do not italicize Arabic text.

## 9. What I need from you

- The real number of years, projects, and technologies
- A photo for the avatar
- Real screenshots for the four projects (or approval to use terminal and diagram images)
- Links: LinkedIn, X, Telegram handle, and the number for the WhatsApp button
- Which support options you actually use
- Timeline years and past roles for the CV
- The promises you can really keep (reply time, support window)
- Testimonials, only if they are real. Skip the section until you have them.

## 10. Order of work

1. Create the Theme variables (Dark and Light) and the text styles.
2. Build Button, Card, Badge, Stat, and Nav as components.
3. Fix the existing sections (hero, about, stats, projects, contact, footer).
4. Add the new sections in the order above.
5. Do the Light mode check, then mobile, then Arabic.
6. Start the Nuxt build, with the wave banner reading the purple primary color.
