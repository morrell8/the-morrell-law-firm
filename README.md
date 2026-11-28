# The Morrell Firm: web platform source (front end)

The source for morrellfirm.com: pages, components, styling, page
metadata, sitemap and robots rules. It is a Next.js 14 application.

## Requirements

- Node.js 18.18 or newer (20 LTS recommended)
- pnpm 9 (`npm install -g pnpm@9`) or npm

## First run

```bash
pnpm install
node scripts/fetch-site-images.cjs   # downloads the site's 135 images (about 120 MB) into public/
cp .env.example .env.local           # optional: fill in the settings you use
pnpm dev                             # http://localhost:3000
```

The images are not inside this archive because of their size. The script
downloads each one from the current site and checks it against
`scripts/site-images.json`, so run it while morrellfirm.com is still online
(or point `SITE_IMAGES_BASE_URL` at another copy of the site).

## Production build

```bash
pnpm build
pnpm start          # serves on port 3000
```

Any host that runs Next.js works: Vercel, Netlify, Render, a Node.js server,
or a container. Add the settings from `.env.example` in the host's
environment settings, then point your domain at the new host.

## Pages

- `/` home
- `/our-results`
- `/motor-vehicle-wreck`
- `/contact-us`
- `/privacy-policy`
- `/sitemap.xml`, `/robots.txt`

## What needs your own setup

| Feature | Setting | Without it |
|---|---|---|
| Contact forms | `CONTACT_FORM_WEBHOOK_URL`: any endpoint that accepts a JSON POST (your CRM, intake software, Zapier, Make, a form service) | Forms ask visitors to call (833) 667-7355; nothing is lost silently |
| Spam protection | `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY` from your own Google reCAPTCHA v3 site. Set both or neither: with the secret set, a submission without a valid token, or scoring below `RECAPTCHA_MIN_SCORE`, is refused | Forms work without the check |
| Office map | `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` from your own Google Cloud project | The map area stays blank |
| Analytics | `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | No analytics tags load |

Form submissions are sent as JSON with: `firstName`, `lastName`, `fullName`,
`phone`, `email`, `message`, `form`, `eventId`, `pageUrl`, `userAgent`, `ip`,
`recaptchaScore`, `submittedAt`. The handler is `app/actions/forms.ts`.

## Things to know

- **Videos.** The site's videos and a few large background images stream
  from links written into the components (search for `amazonaws.com`).
  They play from our media storage today. To host them yourself, upload them to
  your own storage and replace those links.
- **Vercel Analytics and Speed Insights** (`app/components/Tracking.tsx`)
  only report on Vercel; elsewhere they do nothing and can be removed.
- **Fonts.** The site's headings use Friz Quadrata and its body text uses
  Times New Roman. Both are commercial typefaces, and their font files are
  not included because we cannot pass on a licence to them. The styles name
  those fonts first and fall back to Georgia and Times, so the site works
  as is and looks closest when the fonts are installed. To serve the
  originals, buy web licences for them, put the files in `public/fonts/`
  and add `@font-face` rules at the top of `app/globals.css` for the
  families `Friz Quadrata` and `Times New Roman`.
- **Images and video rights.** The images that `fetch-site-images.cjs`
  downloads are the ones your site shows today. The videos are not part of
  this package and are not transferred by it. Before you host any photo or
  video yourself, confirm you hold the rights to it (stock licences,
  photographers, and the clients who appear in case stories).
- **Not included.** Lead notifications (text and email alerts), lead
  storage, call tracking, the chat assistant and the CG Intelligence Suite
  are services of The Casely Group and are not part of this source. There
  is no content editor or login: text and images are edited in the code
  under `app/` and in `public/`.
