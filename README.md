# ProMedia — Commercial Digital Experience

Premium bilingual (English LTR & Arabic RTL) commercial website for **ProMedia Production House**, designed to showcase ProMedia's advertising, creative media production, digital shows, and influencer marketing capabilities to brands, agencies, and corporate clients.

## Architecture & Commercial Narrative

1. **Section 01 — ProMedia Introduction**: Cinematic dark editorial hero presenting ProMedia's identity, production capabilities, and dual CTAs.
2. **Section 02 — What ProMedia Offers**: Three validated commercial pillars (*Advertising & Marketing*, *Creative Media & Production*, *Influencer Marketing & Brand Partnerships*) detailing what ProMedia does, the problem solved, and client deliverables.
3. **Section 03 — Introducing Mohamed Elhagan**: Founder & CEO leadership profile with official photography, verified 20+ year career credentials (Cairo · Paris · GCC), and link to his official portfolio (`https://mohamed-elhagan.vercel.app/`).
4. **Section 04 — Social Media & Audience Impact**: Animated cumulative reach presentation (`3M+ Followers`, `1B+ Views`, `500M+ Likes` with transparent non-live disclaimer) and verified official social channels.
5. **Section 05 — Video Showcase**: Centralized configuration (`src/data/videos.ts`) with category filtering (`All`, `El Turkaya`, `Commercial Films`, `Media & Studio BTS`) and lazy-initialized inline YouTube/Vimeo players (zero iframe overhead on initial load).
6. **Section 06 — Selected Brand Projects**: Editorial showcase of *El Turkaya*, *Tabasam (Tabsom)*, and *Luxury Automotive & Regional Brand Films* (Maserati, Jaguar, BMW, Alameed Coffee Kuwait, almentor, Palm Hills) plus a documented brands wall.
7. **Section 07 — Why ProMedia**: Six concise, verified commercial advantages.
8. **Section 08 — Commercial Contact**: Validated inquiry form connected to `POST /api/contact` with optional Resend/webhook delivery and direct WhatsApp/Email dispatch fallback (never faking email delivery).

## Tech Stack

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Editorial Dark Theme (`Cormorant Garamond`, `Manrope`, `Alexandria`)
- **Motion**: Framer Motion (respecting `prefers-reduced-motion`)
- **Icons**: Lucide React

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding New Videos

Edit `src/data/videos.ts` and append a new `VideoItem` entry (YouTube or Vimeo). No UI changes are required.

## Environment Variables (Optional)

See `.env.example`:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain for SEO, `robots.txt`, and `sitemap.xml`
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL` — Enables automated email delivery from `/api/contact`
- `CONTACT_WEBHOOK_URL` — Alternative CRM/Slack/Zapier webhook delivery

## Source Verification & Recorded Limitations

- Verified public sources inspected: `pro-media.net`, `mohamed-elhagan.vercel.app`, `elhagan-web.pages.dev`, `youtube.com/@MohamedElhagan`.
- Three supplied Vercel preview URLs (`elzuzzat-digital-media-...`, `el-turkaya-...`, `tabsom-digital-...`) were gated behind Vercel Deployment Protection (SSO login) during autonomous research and are documented transparently as inaccessible preview links.
