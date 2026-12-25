# BSB Technologies website

The agency website for BSB Technologies: six main pages, a privacy policy, six interactive software demos and an enquiry form that saves to a private Google Sheet. It is a static Next.js site hosted on GitHub Pages.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm ci
cp .env.example .env.local   # optional: add your enquiry endpoint
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run check` | Lint, type check, tests and build: everything the deployment runs |
| `npm test` | Tests, including the real `Code.gs` against simulated Google services |
| `npm run build` | Builds the static site into `out/` |
| `npm run preview` | Serves `out/` the way GitHub Pages does |

## Change the content

| To change | Edit |
| --- | --- |
| Email, WhatsApp, phone, social links, privacy policy date | `config/company.ts` |
| Solutions | `data/solutions.ts` |
| Industries | `data/industries.ts` |
| Product demos and client projects | `data/products.ts` |
| Menu items | `config/navigation.ts` |
| Rendered images | `public/images/` (each at 1400 and 700 px wide) |
| Process steps, reasons, common questions | `data/content.ts` |
| Colours, type sizes, spacing, button sizes | The design tokens at the top of `app/globals.css` |
| Industry card images and layout | `components/sections/industry-showcase.tsx` |
| Logos | `public/brand/` |

Empty contact details stay hidden on the site. Push to `main` and the site updates in a few minutes.

### Add a project

Add an entry to `data/products.ts`. For a real client project (get their permission first):

```ts
{
  slug: "client-name",
  title: "Client Name Website",
  label: "Client Project",
  category: "Retail",
  summary: "One sentence for the card.",
  description: "What the client needed and what you built.",
  highlights: ["Something it does", "Something else it does"],
  technology: ["Next.js"],
  image: { src: "/images/client-name.png", alt: "Home page of the Client Name website" },
  liveUrl: "https://client.example",
  formService: "Website",
},
```

Put the picture in `public/images/`. The project's page, sitemap entry and buttons are created for you. For an interactive demo, build a component in `components/demos/`, register it in `components/demos/index.tsx` and set `demo` to its key.

## Enquiry form and Google Sheets

Follow [`integrations/google-sheets/SETUP.md`](integrations/google-sheets/SETUP.md). The web app address is `enquiryEndpoint` in `config/company.ts`. Without a working address, the form shows its error message instead of pretending to work.

## Deployment

`.github/workflows/deploy.yml` checks, builds and publishes the site on every push to `main`. You can also start it from the **Actions** tab.

First-time setup: **Settings > Pages > Source: GitHub Actions**.

| Repository variable (Settings > Secrets and variables > Actions > Variables) | Needed? |
| --- | --- |
| `ENQUIRY_ENDPOINT` | Optional. Overrides `enquiryEndpoint` in `config/company.ts` |
| `TURNSTILE_SITE_KEY` | Only if you use Cloudflare Turnstile |

These are variables rather than secrets because anything in a static website is public. Real secrets stay in Apps Script.

### Use your own domain

Set it in **Settings > Pages > Custom domain**, add the DNS records GitHub shows you, then run the workflow again. The address and base path are read from GitHub Pages, so no code changes are needed. If you use Turnstile, add the new domain to its widget.

While the site lives at `username.github.io/bsb-technologies/`, search engines ignore its `robots.txt`, because they only read that file at the root of a domain. Submit the sitemap in Google Search Console instead. A custom domain solves this.

## Project structure

```text
app/                         Pages, metadata, sitemap and robots.txt
components/                  Layout, sections, form, demos and small UI pieces
config/                      Company details and navigation
data/                        Solutions, industries, products and other content
lib/                         Form rules, submission and URL helpers
integrations/google-sheets/  Apps Script backend and its setup guide
public/                      Logos, favicon and sharing image
tests/                       Automated tests
```

The fonts are Raleway and Montserrat (figures only), both under the SIL Open Font License and served from this site.
