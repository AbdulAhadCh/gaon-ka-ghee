# Ghar Ka Ghee — Landing Page

A premium, single-product landing page for a Pakistani Bilona Desi Ghee
brand, built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer
Motion, Swiper.js, React Hook Form + Zod, and Sonner.

This is a **frontend-only** project. There is no backend, database, or API
route of any kind.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/            # App Router entry (layout, page, global styles)
components/     # All UI sections + reusable primitives (components/ui)
lib/            # cn() utility
types/          # Shared TypeScript types
```

## Connecting the order form to an email service

`components/order-form.tsx` is fully isolated from any backend. Right now,
on submit it only:

1. Validates the fields with Zod
2. Logs the payload to the console
3. Shows a success toast via Sonner

To wire it up to **EmailJS** (or any other provider), open
`components/order-form.tsx` and replace the body of `onSubmit` — everything
else (validation, form state, UI) can stay exactly as-is:

```ts
import emailjs from "@emailjs/browser";

async function onSubmit(data: OrderFormData) {
  await emailjs.send(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    { ...data },
    "YOUR_PUBLIC_KEY"
  );
}
```

## Notes

- Images are royalty-free placeholders from Unsplash — swap the URLs in
  each component (`hero-carousel.tsx`, `our-story.tsx`, `product.tsx`,
  `packaging.tsx`) with real product photography before launch.
- Colors, type scale, and the "pour" divider motif are defined in
  `tailwind.config.ts` and `components/pour-divider.tsx`.
- WhatsApp/social links in `components/footer.tsx` are placeholders —
  update with the brand's real handles and number.
