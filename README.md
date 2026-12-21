# T&L Technical Services Ltd: Company Website

The official website of **T&L Technical Services Ltd**, Mwanza, Tanzania. It presents the company, its services and a searchable catalog of mining chemicals, water treatment products, equipment and parts, and lets customers send enquiries and quote requests.

- **Live site:** https://tlservices.co.tz (once deployed, see [Part 4](#part-4-deployment-guide))
- **Editing screen (Studio):** `https://tlservices.co.tz/studio`
- **Repository:** https://github.com/clairekimani123/T-L-Services--fronted

---

## How to read this document

| If you are... | Read |
|---|---|
| A business owner or staff member who will update products and contact details | [Part 1](#part-1-for-the-business-owner-and-editors) |
| A developer taking over the project | [Part 2](#part-2-for-developers-setup-and-architecture) and [Part 3](#part-3-catalog-scripts) |
| Publishing the site online | [Part 4](#part-4-deployment-guide) |
| Fixing something that broke | [Part 5](#part-5-troubleshooting) |
| Checking whether the site is ready to launch | [Part 6](#part-6-pre-launch-checklist) |

**Contents**

1. [Part 1: For the business owner and editors](#part-1-for-the-business-owner-and-editors)
2. [Part 2: For developers: setup and architecture](#part-2-for-developers-setup-and-architecture)
3. [Part 3: Catalog scripts](#part-3-catalog-scripts)
4. [Part 4: Deployment guide](#part-4-deployment-guide)
5. [Part 5: Troubleshooting](#part-5-troubleshooting)
6. [Part 6: Pre-launch checklist](#part-6-pre-launch-checklist)
7. [Part 7: Roadmap and known items to confirm](#part-7-roadmap-and-known-items-to-confirm)
8. [Glossary](#glossary)

---

# Part 1: For the business owner and editors

## 1.1 How the website works, in plain words

Think of the website as a **shop**.

- The **shop front** is what visitors see: the pages, colours, menus and layout. A developer builds and changes this.
- The **warehouse** holds the stock: your products, categories, photos and contact details. You manage this yourself in a tool called **Studio**.
- When a visitor opens a page, the website fetches the latest stock from the warehouse and shows it. You never have to touch the shop front to change a price tag or add a product.

## 1.2 What the website contains

| Page | Address | What it shows |
|---|---|---|
| Home | `/` | Image slider, product families, additional services, product category tiles, counters, why choose us, who we are, catalog download |
| About Us | `/about` | Company story, mission, vision, values, leadership team |
| Products | `/products` | All products with search, category list and page numbers |
| Category | `/products/<category>` | The products in one category |
| Product | `/products/<category>/<product>` | Photos, specifications, description, quote button, related products |
| Services | `/services` | The services T&L offers, with photos |
| Contact | `/contact` | Enquiry form, address, phones with WhatsApp, email, hours |
| Privacy Policy | `/privacy-policy` | How personal information is handled |
| Terms of Use | `/terms` | Terms for using the website |
| Editing screen | `/studio` | **Staff only.** Where content is managed |

Every page also has the header (menu with the Products mega-menu), the footer with a **Quick Inquiry** form, and a search-engine-friendly structure.

## 1.3 Signing in to Studio

1. Go to `https://tlservices.co.tz/studio`.
2. Sign in with the account that was invited to the project (Google, GitHub or email).
3. You will see four sections on the left: **Categories**, **Products**, **Services** and **Site Settings**, plus **Inquiries**.

To give a colleague access, ask the project owner to invite them at **sanity.io/manage**, then **Members**. Give the **Editor** role to people who add products, and **Viewer** to people who only need to read enquiries.

## 1.4 The golden rule: Draft vs Published

Every change you make is first saved as a **Draft**. **Drafts are not visible on the website.** Click the **Publish** button (bottom right of the editor) to make a change live.

After publishing, wait **about one minute**. The website keeps a short-term copy of the content to stay fast, so changes appear within a minute or so.

## 1.5 Everyday tasks

### Add a product

1. In Studio open **Products**, then click the **+** (new product) button.
2. Fill in:
   - **Name**, for example "Sulphuric Acid".
   - **Slug**: click **Generate**. This becomes the web address. Keep it lower case.
   - **Category**: choose where it belongs (for example "Leaching & Absorption").
   - **Summary**: one or two sentences (maximum 200 characters). It appears on product cards.
   - **Description**: the longer text.
   - **Specifications**: rows of *label* and *value* (for example Chemical formula: H2SO4). Add only facts you are sure of.
   - **Images**: click **Add item**, upload a photo and **always fill in the Alt text** (a short description of the photo, for example "Blue drum of sulphuric acid"). The first image is the main one.
   - **Datasheet** and **Safety data sheet**: optional PDFs that add download buttons.
3. Click **Publish**.

**Photo tips:** use a clean photo on a white or plain background, with the product centred. Very large files are fine, because the website resizes them.

### Add or edit a category

Open **Categories**. A category with **no parent** is a *family* (for example "Mining Chemicals"). A category with a **parent** is a normal category inside that family. Give each one a name, slug, a short summary and a picture (the picture appears on the home page tile). Publish when done.

### Change the contact details, hours and tagline

Open **Site Settings** (there is only one, edit it, never create a second). Update company name, tagline, the **single** public email address, the two phone numbers, address and business hours. These appear in the header, footer and contact page, so you change them in one place.

### Read customer enquiries

Every message sent through the contact form or the footer **Quick Inquiry** form is:

1. saved in Studio under **Inquiries** (newest first), and
2. emailed to the team addresses set by the developer.

Open an enquiry, reply by email, then change its **Status** to *Contacted* or *Closed*. Enquiries are personal information, so only staff who need them should have Studio access.

### Changes that need a developer

Some text lives in the website's code and is not in Studio yet:

- The **About** page text, the **team** list and the **Services** page text
- The home page slider text and the "Why choose us" wording
- The Privacy Policy and Terms of Use

Send the new wording to your developer. (A future upgrade can move these into Studio, see [Part 7](#part-7-roadmap-and-known-items-to-confirm).)

## 1.6 Do and don't

| Do | Don't |
|---|---|
| Publish after every edit | Leave important edits as drafts |
| Write alt text for every image | Upload photos you do not have the right to use |
| Keep slugs lower case with hyphens | Change a slug of a live product (its old web address will stop working) |
| Use one Site Settings document | Create a second Site Settings |
| Keep specifications factual | Invent specifications or certifications |
| Use photos you own or are licensed to use | Share the login or the access tokens |

---

# Part 2: For developers: setup and architecture

## 2.1 Technology

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript** |
| Rendering model | **Cache Components** (`cacheComponents: true`), `'use cache'` data functions, `<Suspense>` around runtime data |
| Styling | **Tailwind CSS v4** (design tokens in CSS `@theme`), Google fonts **Fjalla One** (headings) and **Roboto** (text) |
| Content / database | **Sanity** (hosted content lake) with **Sanity Studio embedded at `/studio`** (`next-sanity`) |
| Email | **Resend** |
| Images | Sanity image CDN through `next/image`; `sharp` for the normalisation script |
| Hosting | **Vercel** (recommended) |
| Package manager | npm |

There is **no separate database or backend server**. Sanity stores all content and customer enquiries; Next.js server code reads and writes to it.

## 2.2 Prerequisites

- **Node.js 22.12 or newer** (the Sanity CLI refuses older versions). With nvm: `nvm install 22 && nvm use 22 && nvm alias default 22`
- npm 10+
- Git
- A Sanity account and project (dataset `production`)
- A Resend account (for email)
- Linux only: raise the file-watch limit so the dev server can watch files
  ```bash
  echo "fs.inotify.max_user_watches=524288" | sudo tee /etc/sysctl.d/99-inotify.conf
  sudo sysctl --system
  ```

## 2.3 First-time setup

```bash
git clone https://github.com/clairekimani123/T-L-Services--fronted.git
cd T-L-Services--fronted        # then cd into the folder that contains package.json
npm install
cp .env.example .env.local      # or create .env.local by hand (see below)
npm run dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/studio` for Studio.

### Environment variables (`.env.local`)

Never commit this file. Next.js reads it only at start-up, so **restart the dev server after editing it**.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Your Sanity project ID (written by the Sanity CLI) |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Usually `production` |
| `SANITY_WRITE_TOKEN` | Yes | Sanity API token with **Editor** permission. Used by the import scripts, to save enquiries, and (unless `SANITY_READ_TOKEN` is set) by the website to read private documents. **Server only.** |
| `SANITY_READ_TOKEN` | Optional | A **Viewer** token. If present, the website uses this for reading instead of the write token (least privilege, recommended in production) |
| `RESEND_API_KEY` | Yes | API key from resend.com |
| `CONTACT_FROM` | Yes | Sender, for example `T&L Website <noreply@tlservices.co.tz>`. While testing: `TL Website <onboarding@resend.dev>` |
| `CONTACT_TO` | Yes | Comma-separated recipients. While testing with `onboarding@resend.dev` this **must be the email you signed up to Resend with** |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Public address, e.g. `https://tlservices.co.tz`. Used for the sitemap, canonical links and structured data. Defaults to `http://localhost:3000` |

Create the Sanity token at **sanity.io/manage → your project → API → Tokens → Add API token**.

### Useful commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Run the production build locally |
| `npm run lint` | Lint the code |

## 2.4 Project structure

```
.
├─ app/
│  ├─ layout.tsx               Root layout: <html>, fonts, site-wide metadata (no header/footer here)
│  ├─ globals.css              Tailwind import + design tokens (@theme) + heading font rules
│  ├─ icon.png                 Browser tab icon (used automatically by Next.js)
│  ├─ sitemap.ts, robots.ts    /sitemap.xml and /robots.txt (built from Sanity)
│  ├─ studio/[[...tool]]/      Sanity Studio embedded at /studio
│  └─ (site)/                  Route group: every public page (adds header + footer, no URL change)
│     ├─ layout.tsx            Header + {children} + Footer
│     ├─ page.tsx              Home
│     ├─ about/ services/ contact/ privacy-policy/ terms/
│     ├─ products/
│     │  ├─ page.tsx                      /products (search + pagination)
│     │  └─ [category]/
│     │     ├─ page.tsx                   /products/<category>
│     │     └─ [product]/page.tsx         /products/<category>/<product>
│     ├─ not-found.tsx         404 page (keeps header and footer)
│     └─ [...rest]/page.tsx    Catch-all that triggers the 404 inside the site layout
├─ components/
│  ├─ Header.tsx, MobileNav.tsx            Navy header, Products mega-menu, Services dropdown, mobile accordion
│  ├─ Footer.tsx, QuickInquiry.tsx         Footer with contact info and quick form
│  ├─ HeroSlider.tsx                       3-slide hero (arrows, dots, pause button, honours reduced motion)
│  ├─ CategoryTiles.tsx                    Home category tiles with family filter tabs
│  ├─ StatCounters.tsx                     Animated counters
│  ├─ PageBanner.tsx, PageLoading.tsx      Page title banner with "You are here" ribbon; loading state
│  ├─ ProductCard.tsx, CategorySidebar.tsx, Pagination.tsx
│  └─ ContactForm.tsx                      Contact form (client component using a server action)
├─ lib/
│  ├─ sanity.ts            READ client (server only; token + 'published' perspective)
│  ├─ sanity-write.ts      WRITE client (server only; saves enquiries)
│  ├─ queries.ts           Site settings + top-level categories
│  ├─ catalog.ts           Category tree, category page, product detail, types
│  ├─ search.ts            Search + pagination + related products
│  ├─ home.ts              Data for home tiles and counters
│  ├─ seo.ts               SITE_URL + all paths for sitemap / static params
│  ├─ inquiry.ts           Server action: validate → save to Sanity → email
│  ├─ lookup.ts            Product name for the pre-filled quote subject
│  ├─ content.ts           About text, team, company history, services (edit text here)
│  ├─ home-content.ts      Slider, family cards, additional services, why-choose text
│  └─ nav.ts, format.ts    Menu links; tel: and WhatsApp link helpers
├─ sanity/ (created by the Sanity CLI)
│  └─ schemaTypes/         category, product, service, siteSettings, inquiry (+ index.ts)
├─ scripts/                Catalog tools (see Part 3)
│  ├─ catalog.mjs  import.mjs  import-mizztech.mjs  category-images.mjs  normalize-images.mjs  cleanup.mjs
│  └─ images/              Product photos named <product-slug>.jpg; images/categories/ for category photos
├─ public/
│  ├─ logo.png             Official logo (from the letterhead)
│  ├─ images/              hero-1..3.jpg, card-*.jpg, about.jpg, services/*.jpg
│  └─ downloads/tl-catalog.pdf   Trimmed company catalog
├─ sanity.config.ts  sanity.cli.ts  next.config.ts  package.json  .env.local (NOT committed)
```

## 2.5 How rendering and data work

**Server components by default.** Pages and most components run on the server and fetch from Sanity directly. Only components that need interactivity use `'use client'`: `MobileNav`, `HeroSlider`, `CategoryTiles`, `StatCounters`, `ContactForm`, `QuickInquiry`.

**Cache Components.** `next.config.ts` enables `cacheComponents` and `partialPrefetching`. Consequences to remember:

- Data functions start with `'use cache'`, set `cacheLife('minutes')` and `cacheTag(...)`. Published content therefore appears within about a minute.
- **Runtime data** (`params`, `searchParams`) must be read **inside a `<Suspense>` boundary**. Pattern used on every dynamic page: the exported page renders `<Suspense><Content params={params} /></Suspense>` and `Content` awaits `params`.
- Route-segment config such as `export const dynamic = 'force-static'` is **not allowed** (it caused the original Studio build error).
- Avoid `new Date()` and other non-deterministic calls in server components during prerender (the footer deliberately has no year).
- Category and product pages export `generateStaticParams` (so known pages are prerendered) and `generateMetadata`.

**Route group `(site)`.** The folder name in round brackets shares a layout without adding to the URL. Studio lives outside it, so it has no website header/footer.

**Sanity clients.**

- `lib/sanity.ts` is the read client. It uses `perspective: 'published'` (so drafts never appear) and a token, because **documents whose `_id` contains a dot are private** in Sanity and anonymous reads cannot see them (the first import script created IDs like `category.slug`). Documents created now use dash IDs (`category-slug`, `product-slug`).
- `lib/sanity-write.ts` is only for saving enquiries.
- Never import either file from a `'use client'` component, or the token would reach the browser.

### Content model (Sanity schemas)

| Type | Key fields | Notes |
|---|---|---|
| `category` | name, slug, **parent** (reference), summary, image (+alt), order | No parent = *family*. Menu and tiles follow `order` |
| `product` | name, slug, **category** (reference), summary (max 200), description (rich text), specs[ {label, value} ], images[] (+required alt), datasheet (PDF), sds (PDF), featured | A product may point at a family or at a category inside it |
| `service` | title, slug, summary, body, order | Defined; the Services page currently reads `lib/content.ts` |
| `siteSettings` | companyName, tagline, email, salesPhone, adminPhone, address, hours, logo | **One document only** |
| `inquiry` | name, company, email, phone, subject, message, createdAt, status (new / contacted / closed) | Written by the server; read-only fields in Studio |

### Catalog structure (current)

4 families and 32 categories:

- **Mining Chemicals**: Flocculants & Coagulants, pH Adjustment & Control, Flotation Reagents, Leaching & Absorption, Gold Room Reagents, Cyanide Detoxification
- **Water Treatment**: Anti-Scalants & Dispersants, Biocides, Corrosion Inhibitors, RO Membrane Control, Boilers, Surface Coatings
- **Equipment & Parts**: Slurry Pumps, Chemical Pumps, Crusher Spare Parts, Conveyor Belts, Valves, Flotation Accessories, Centrifugal Pumps, Submersible Pumps, Other Pumps, Pump Wearing Parts
- **Mining Machinery**: Crushers, Screening, Cyclones, Magnetic Separation, Grinding Mills, Electric Motors, Mining Electrical Equipment, Excavator Parts, Skid-Mounted Diesel Units, Pontoon Barge Systems

The first 18 mirror the structure of the sister company's site; the rest cover T&L's equipment and the Mizztech range. The single source of truth is `scripts/catalog.mjs`.

## 2.6 Forms and enquiries

Both the Contact form and the footer Quick Inquiry call the same server action, `sendInquiry` in `lib/inquiry.ts`:

1. **Honeypot**: a hidden field `hp_check`. If filled (bots do), the action returns a fake success and does nothing.
2. **Validation** on the server: name at least 2 characters, valid email, message at least 10 characters. Line breaks are removed from single-line fields to prevent email header injection. Errors return next to the fields and the typed values are kept.
3. **Save to Sanity first** (`inquiry` document, status `new`), so an enquiry is never lost.
4. **Email via Resend** to `CONTACT_TO`, with the customer's address as reply-to. It retries once on a network error. Plain-text email avoids HTML injection.
5. The visitor sees success if **either** the save or the email worked; an error only if both failed.

"Request Quote" links pre-fill the subject: `/contact?product=<slug>` and `/contact?service=<slug>`.

## 2.7 Design system

Defined in `app/globals.css` under `@theme`:

| Token | Value | Use |
|---|---|---|
| `brand-navy` | `#0b2545` | Header, footer, headings |
| `brand-blue` | `#1d4ed8` | Links, secondary buttons |
| `accent` | `#ea580c` | Small accents, hover colour |
| `accent-dark` | `#c2410c` | Buttons with white text (about 5:1 contrast) |
| `surface` | `#f8fafc` | Page background |
| `ink` | `#0f172a` | Body text |

Headings use Fjalla One (single weight, so faux bold is disabled); body text uses Roboto. Layout width is `max-w-7xl`; the product pages use a wider container and show 4 products per row on large screens.

## 2.8 Images

| Where | Convention |
|---|---|
| Logo | `public/logo.png` (white background; sits on a white pill in the navy header) |
| Tab icon | `app/icon.png` |
| Home slider | `public/images/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` (text in `lib/home-content.ts`) |
| Home cards / about | `public/images/card-chemicals.jpg`, `card-water.jpg`, `card-equipment.jpg`, `card-machinery.jpg`, `about.jpg` |
| Service photos | `public/images/services/<service-slug>.jpg` (paths in `lib/content.ts`) |
| Product photos | Uploaded to Sanity. Bulk: place `scripts/images/<product-slug>.jpg` and run the import script |
| Category photos | Sanity; bulk: `scripts/images/categories/<category-slug>.jpg` |

Remote images are allowed from `cdn.sanity.io` in `next.config.ts` (`images.remotePatterns`).

## 2.9 SEO, accessibility and quality

**SEO:** per-page `title` and `description`; `generateMetadata` for category and product pages (canonical URL, Open Graph image); `/sitemap.xml` and `/robots.txt` generated from Sanity (Studio is disallowed); **Organization** structured data (JSON-LD) on the home page; `metadataBase` from `NEXT_PUBLIC_SITE_URL`; a custom 404.

**Accessibility:** landmark regions and labelled navigation; keyboard-operable mega-menu (opens on focus as well as hover); accessible mobile menu with `aria-expanded`; slider with Pause/Play, labelled slides, and no autoplay when the visitor prefers reduced motion; visible focus states; form labels and `aria-invalid`/`aria-describedby` on errors; **alt text is required for product images in Studio**; button colours chosen for contrast. Always re-check new colour pairs with a contrast checker (WebAIM).

**Privacy:** the Privacy Policy and Terms pages are included. They are drafts written for this site and **should be reviewed by a lawyer** before launch.

---

# Part 3: Catalog scripts

All scripts are in `scripts/` and run with Node 22: `node --env-file=.env.local scripts/<name>.mjs`. They need `SANITY_WRITE_TOKEN` and `npm i -D @sanity/client` (the normaliser also needs `sharp`).

All scripts are **safe to re-run**: they create what is missing and skip what exists. Add `--dry` to preview without writing anything.

| Script | What it does |
|---|---|
| `catalog.mjs` | **Data only.** The list of categories and the T&L products (text, specs, category). Edit this to change the starting catalog |
| `import.mjs` | Creates missing categories and products from `catalog.mjs`, syncs category order/parent and product category links, and attaches photos from `scripts/images/`. Prints which categories and products still lack a photo |
| `import-mizztech.mjs` | Reads the public product list from mizztech.com, downloads each photo and creates products in the matching category. Default **6 per category**; `--per-category=N` or `--all` (about 300) |
| `category-images.mjs` | Gives every category without a picture one, reusing a product photo from that category, else from the same family (placeholder) |
| `normalize-images.mjs` | Trims empty margins and centres every product photo on a 1000×1000 white square so all cards look the same. Run again after any new import |
| `cleanup.mjs` | Deletes categories that are not in `catalog.mjs` **and** are not used by anything |

### Recommended order (new project or after changing the catalog)

```bash
npm i -D @sanity/client sharp

node --env-file=.env.local scripts/import.mjs                 # 1. categories + T&L products
node --env-file=.env.local scripts/import-mizztech.mjs --dry  # 2. preview the Mizztech import
node --env-file=.env.local scripts/import-mizztech.mjs        #    then run it
node --env-file=.env.local scripts/category-images.mjs        # 3. category pictures
node --env-file=.env.local scripts/normalize-images.mjs       # 4. uniform product photos
node --env-file=.env.local scripts/cleanup.mjs                # 5. remove unused old categories
```

Notes:

- The import never overwrites text you edited in Studio, and never replaces an image that already exists. To replace an image, remove it in Studio and run the script again.
- Products are matched by **slug**. Keep slugs lower case; a differently-cased slug would be treated as a different product.
- Run `import.mjs` before `import-mizztech.mjs`: the latter needs the categories to exist.
- A write token can change all content. Create a separate token for scripts if you prefer, and delete it when finished.

---

# Part 4: Deployment guide

Recommended host: **Vercel** (made by the creators of Next.js; free tier is enough to start).

### Step by step

1. **Push the code to GitHub.** Make sure `.env.local` is **not** included (`git status` should not list it). If your project sits in a nested folder with its own `.git`, use only one repository for it.
2. **Create the Vercel project.** vercel.com → *Add New → Project* → import the GitHub repository. Framework: Next.js. If the project is in a sub-folder, set **Root Directory** to the folder that contains `package.json`.
3. **Add environment variables** in *Project Settings → Environment Variables* (all values from [section 2.3](#environment-variables-envlocal)). Set `NEXT_PUBLIC_SITE_URL=https://tlservices.co.tz`. Prefer a **Viewer** token as `SANITY_READ_TOKEN` for reading, and keep the **Editor** token as `SANITY_WRITE_TOKEN` (needed to save enquiries).
4. **Deploy.** Open the preview address and test every page.
5. **Connect the domain.** *Settings → Domains* → add `tlservices.co.tz` and `www.tlservices.co.tz`. At the domain registrar, add the DNS records **exactly as Vercel displays them**. Allow up to a few hours for DNS to update. HTTPS is automatic.
6. **Verify the email domain in Resend.** *Domains → Add domain* `tlservices.co.tz`, add the DNS records Resend shows (SPF and DKIM), wait for "Verified". Then set:
   ```
   CONTACT_FROM=T&L Website <noreply@tlservices.co.tz>
   CONTACT_TO=info@tlservices.co.tz,mabula@tlservices.co.tz,petro@tlservices.co.tz
   ```
   (Confirm with the client which addresses should receive enquiries.)
7. **Allow Studio on the live domain.** sanity.io/manage → project → *API → CORS origins* → add `https://tlservices.co.tz` (and `https://www.tlservices.co.tz`) **with "Allow credentials" ticked**. Without this, `/studio` will not load on the live site.
8. **Check the technical files:** open `/sitemap.xml` and `/robots.txt`, then submit the sitemap in **Google Search Console**.
9. **Redeploy** after changing environment variables.

### After launch

- Content edits in Studio show on the live site within about a minute.
- Code changes: push to GitHub and Vercel redeploys automatically.
- Keep a second owner on the Sanity project and the Vercel project so access is never lost.

---

# Part 5: Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `create-sanity` says "Node.js version >=22.12 required" | Old Node | `nvm install 22 && nvm use 22 && nvm alias default 22` |
| "OS file watch limit reached" when starting `npm run dev` | Linux limit | Raise `fs.inotify.max_user_watches` (see 2.2). Stop leftover dev servers: `pkill -f "next dev"` |
| "Another next dev server is already running" / port in use | Old server still running | `kill <PID>` shown in the message, then `npm run dev` |
| Hundreds of red TypeScript errors in a component | File saved as `.ts` instead of `.tsx` (or `.jsx`) | Rename to `.tsx`. Files with JSX tags must be `.tsx` |
| Build error: Route segment config "dynamic" is not compatible with `cacheComponents` | Line `export const dynamic = 'force-static'` | Delete that line (e.g. in `app/studio/[[...tool]]/page.tsx`) |
| Studio shows content, website shows nothing for new items | Documents with a dot in `_id` are private | Use `lib/sanity.ts` with the token (already the case), and use dash IDs for new documents |
| Website still shows old content after publishing | Short-term cache | Wait about a minute and refresh; restart `npm run dev` to clear it locally |
| Contact form says thank you but no email, terminal shows "honeypot triggered" | Browser autofilled the hidden field | The field is `hp_check` with `display: none`; make sure `ContactForm.tsx` and `QuickInquiry.tsx` use that |
| "Unable to fetch data. The request could not be resolved." from Resend | Network or DNS problem on the machine | Test `curl https://api.resend.com`; try `NODE_OPTIONS=--dns-result-order=ipv4first npm run dev`; the action already retries once |
| No email while testing | Using `onboarding@resend.dev` | `CONTACT_TO` must be the exact email you signed up to Resend with; check the Resend *Emails* log |
| Logo shows as a broken image | `public/logo.png` missing | Add the file to `public/` |
| `Missing SANITY_WRITE_TOKEN` / 401 from a script | Token missing or created as *Viewer* | Create an **Editor** token and add it to `.env.local` |
| `Cannot find package '@sanity/client'` or `sharp` | Not installed | `npm i -D @sanity/client sharp` |
| Studio blank or CORS error on the live site | Domain not allowed | Add the domain under Sanity *CORS origins* with credentials |
| `sed`/`cp` warning about `-n` | Harmless GNU notice | Ignore, or use `cp --update=none` |
| Next.js warns it ignored a `package-lock.json` in your home folder | Stray lockfile outside the project | `next.config.ts` sets `turbopack.root`; optionally move the stray files |

---

# Part 6: Pre-launch checklist

**Content**

- [ ] Site Settings filled in: one public email, both phones, address, hours, tagline
- [ ] Team names and roles confirmed (`lib/content.ts`)
- [ ] Claims confirmed with the client (see Part 7)
- [ ] Product text reviewed; no invented specifications or certifications
- [ ] Every product and category has a real or acceptable photo; alt text present
- [ ] Test enquiries deleted from Studio

**Legal and permissions**

- [ ] Privacy Policy and Terms reviewed by a lawyer
- [ ] Written confirmation that T&L may use the Mizztech and Naima products and photos
- [ ] No licence, tax or bank documents exposed on the site or in the downloadable catalog

**Technical**

- [ ] `npm run build` passes with no errors
- [ ] All environment variables set on Vercel; `NEXT_PUBLIC_SITE_URL` correct
- [ ] Domain connected and HTTPS working; Resend domain verified; Sanity CORS origins added
- [ ] Contact form and Quick Inquiry tested on the live site (email arrives; enquiry appears in Studio)
- [ ] `/sitemap.xml` and `/robots.txt` load; sitemap submitted to Google Search Console
- [ ] Lighthouse check (performance, accessibility, SEO) and a keyboard-only walk-through
- [ ] Colour contrast re-checked for any changed colours
- [ ] Studio access given to the client; at least two project owners

**Housekeeping**

- [ ] Compress `public/downloads/tl-catalog.pdf` (it is large)
- [ ] Tokens rotated if they were ever shared; script-only tokens deleted

---

# Part 7: Roadmap and known items to confirm

## Items to confirm with the client

| Item | Why |
|---|---|
| "24/7 technical support" and "compliance and certification support" in the Additional Services list | Taken from the sister company's site, not from T&L's profile |
| Public address: **Buzuruga Plaza (Nyerere Road)** is used on the site; the company profile also shows **Nyakato Industrial Area** | Confirm which to show, and which is the workshop |
| Official logo | The letterhead logo is used. The profile contains a different flask-style logo (`logo-profile.png`) |
| Leadership team | Only first names (Mabula, Petro) and their email addresses are known |
| Belt Conveyor photo | Carries a "Shivam Magnetics" watermark; use a clean photo or confirm T&L may show it |
| Pump photos with black backgrounds | Replace with white-background photos for a uniform look |
| Ball Mill photo | None available yet |
| Placeholder photos | Several category pictures are borrowed from products until real ones exist |
| Mizztech content | Confirm permission to show another company's products and photos |

## Optional improvements (not built yet)

- **Instant updates:** a Sanity webhook calling a revalidation route (`revalidateTag`) so edits appear immediately instead of within about a minute
- Move **About, Services, slider and team text** into Studio so the client can edit them without a developer
- **Analytics** and a cookie notice if tracking is added (update the Privacy Policy at the same time)
- A **quote basket** (several products in one quote request)
- Water-treatment and other product content written specifically for T&L
- Product structured data and a "Request a quote" tracking dashboard

---

# Glossary

| Term | Meaning |
|---|---|
| **CMS** | Content Management System: the tool where content is edited. Here it is Sanity |
| **Studio** | Sanity's editing screen, available at `/studio` |
| **Draft / Published** | A draft is a private work in progress; only published content appears on the website |
| **Slug** | The web-address part of an item, e.g. `caustic-soda` in `/products/ph-adjustment-control/caustic-soda` |
| **Family / Category** | A top-level group (family) and the groups inside it (categories) |
| **Alt text** | A short written description of an image, for screen readers and search engines |
| **Repository (repo)** | The stored, versioned copy of the code on GitHub |
| **Deploy** | Publish a new version of the website online |
| **Environment variable** | A private setting (like a password or key) kept outside the code |
| **Token** | A secret key that lets a program read or write content. Treat it like a password |
| **DNS** | The internet's address book; records here point your domain to the host |
| **Cache** | A short-term saved copy that makes pages load faster |
| **Server action** | Code that runs on the server when a form is submitted |
| **GROQ** | Sanity's query language, used to fetch content |

---

*Built with Next.js, Sanity, Tailwind CSS and Resend. Documentation last updated: December 2026.*