This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Routes (one per design file)

| Route | Design file |
|---|---|
| `/` | index.html (landing) |
| `/home` | home.html (บ้าน) |
| `/condominium` | condominium.html |
| `/townhome` | townhome.html |
| `/loan-calculator` | loan-calculator.html |
| `/contact-us` | contactUs.html (`/contactUs` redirects here) |

Thai is the default and has no prefix; the same routes in English are under `/en` (`/en/home`, …).

## Languages (`src/i18n`)

- `th.json` / `en.json`: every text on the site. Both files need the same keys.
- `listings.en.json`: English for listing texts, keyed by the exact Thai text in the sheet. A Thai text that is new or edited needs a new entry here; until then its description falls back to a sentence built from the listing's numbers, and other details stay in Thai.
- `bun run check` fails when a key, a placeholder or a translation of a built-in listing is missing.

## Components (atomic design)

`src/components/` — `atoms` (icon, line-qr, json-ld) + `ui` (shadcn primitives) → `molecules` (property-card, contact-form, gallery, …) → `organisms` (header, footer, hero, property-list, loan-calculator, …) → `templates` (main-template, property-detail-template) → pages in `src/app/[lang]`.
