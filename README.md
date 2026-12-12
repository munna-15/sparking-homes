# Sparkling Homes LLC: homepage

Next.js 16 (App Router), React 19, TypeScript 7 and Tailwind CSS v4.

## Change the whole website from one file

Open **`src/config/site.ts`**. It holds everything:

- business name, phone, hours, address, Instagram, website address
- every heading and paragraph (hero, why us, services, about, reviews, FAQ, booking form, footer)
- services list, reviews, FAQs, "how it works" steps, form options
- which sections are shown (`sections: { ... }`)
- hero video, hero image and every photo (paths inside `/public`)
- search-engine title and description

Colours are the only thing outside it: edit the `@theme` block in `src/app/globals.css`.

### Photos and video

Put files in `public/` and set the paths in `site.ts`:

| Where | Path in `site.ts` | Suggested file |
| --- | --- | --- |
| Hero video | `hero.video.mp4` / `hero.video.webm` | `public/video/hero.mp4`, `hero.webm` |
| Hero poster (shown before the video loads) | `hero.poster` | `public/images/hero-poster.jpg` |
| Hero photo (when there is no video) | `hero.image` | `public/images/hero.jpg` |
| About photo (4:5) | `images.about` | `public/images/about.jpg` |
| Before / after (same angle, 16:10) | `images.before`, `images.after` | `public/images/before.jpg`, `after.jpg` |
| One photo per service (4:3) | `images.services.<id>` | `public/images/residential.jpg`, `deep.jpg`, `spruce.jpg`, `commercial.jpg`, `vrbo.jpg` |

A path left as `undefined`, or a file that is missing, shows a labelled placeholder. The site never breaks.
Hero video tips (ffmpeg commands): `public/video/README.txt`.

### Dark layer over the hero video

`hero.overlay` (0 to 100). Raise it if text is hard to read, lower it to show more of the video.

### Pricing

Only add-on prices were provided (the `addons` list, shown in its own section). The plan pricing section stays hidden. To show it, set `SHOW_PRICING = true` at the top of `site.ts` and replace the SAMPLE prices in `pricing.plans`.

### Email and social links

`email` and the `social` list in `site.ts` appear in the booking section, footer and Google data. Remove an entry to hide it.

## Quote form

The form posts to `/api/lead`. Copy `.env.example` to `.env.local` and set either `LEAD_WEBHOOK_URL` (Zapier, Make, Slack) or the Resend variables to get leads by email. With neither set, leads are only written to the server log.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Node 20.9 or newer.

## Effects

`src/components/Water.tsx` holds the wave dividers, wash-in reveal, bubbles and count-up. All motion switches off for visitors who prefer reduced motion.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the real website address.
- Replace the favicon (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`) with the real logo.
- Check the copy the client did not provide: service descriptions, "about" text, FAQs, the checklist in `included`.
