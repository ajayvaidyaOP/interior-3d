# Royal Raje Interior

A responsive static React site for RR Interior Hub, Pune. The production files do not require a server-side application or a database.

## Development

Run `npm install` and `npm run dev`.

## Production

Run `npm run build`. Upload the contents of `dist/`, including `images/`, to a static host such as Netlify, Vercel or your hosting provider's public directory. Use HTTPS in production.

## Studio Details

Phone numbers, the WhatsApp recipient, Instagram, map links and service options are centralised in `src/lib/site.ts`.

WhatsApp integration uses the official click-to-chat link format. The enquiry form validates the visitor's details and opens a draft message addressed to the studio. The visitor must tap Send inside WhatsApp. The site does not store enquiries, send messages automatically, or claim that a message has been delivered.

## Brand Assets

`public/images/royal-raje-logo.svg` is a reference-based vector recreation of the logo supplied in the conversation, not the original uploaded raster image. Replace this asset with the approved original when available and update `src/components/Crest.tsx` and the favicon if the file format changes.

Interior visuals are illustrative design concepts, not documented completed client projects. They are labelled accordingly on the website and can be replaced with approved project photography. Responsive WebP versions are served for faster loading.

## Checks

Run `npx tsc --noEmit`, `npm run build`, and `npx playwright test`. To test the built production files, run `TEST_PREVIEW=1 npx playwright test` after building.

Browser tests cover desktop and mobile layouts, navigation, project previews, footer policy dialogs, form validation, blocked-popup recovery, encoded WhatsApp handoff and automated accessibility checks. External WhatsApp navigation is intercepted in tests; no real enquiry is sent.