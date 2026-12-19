# Divinely Events Decor Ireland: luxury redesign concept

Speculative redesign by Zentrox Studio of https://divinelyeventsireland.com/

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, React Three Fiber (hero petals only), Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Content source

All business facts live in `src/lib/site.ts`: prices, package contents, testimonials (verbatim, spelling included),
contact details, and the 15 portfolio images. Everything was taken from the live site's bundle or the Zentrox brief.

## Enquiry form: integration

The live site submits a **Netlify Form** named `wedding-inquiry` (honeypot `bot-field`). This build keeps that contract.

- `src/components/Enquiry.tsx` POSTs url-encoded fields to `/__forms.html`
  (override with `NEXT_PUBLIC_ENQUIRY_ENDPOINT`, e.g. a Formspree URL).
- `public/__forms.html` registers the form so Netlify detects it at deploy time. Keep its field names in sync.
- **Success is only shown when the host accepted the submission.** Netlify responses carry an `x-nf-request-id`
  header; on any other host (including `next dev`/`next start`) the form shows its error state and says nothing was
  sent. Nothing is ever reported as sent when it was not.
- Set up Netlify email notifications for the form in the Netlify dashboard (Forms → Notifications).

## Items to confirm with the client

- **Email address.** The live site shows `info@divinelyeventsireland.com`; the brief supplies
  `divinelyeventsdecor@gmail.com`. The build uses the brief's address (`SITE.email`), including in the privacy policy.
- Social/SEO: `metadataBase` points at the live domain; there is no `robots` restriction. Add `noindex` while this is
  a private concept.
- Google reviews link is a Google search for the business's reviews (the live site's own destination, simplified).
