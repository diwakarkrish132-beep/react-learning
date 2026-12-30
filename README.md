# Render notes

I added `console.log("render: <name>")` to `CartBadge`, `CartLines` and the
Add to cart button, then clicked the button on a product card (home page).

## What logged

- `render: CartBadge`

`CartBadge` reads the item count from the store. The count changed, so it
rendered again.

## What did not log

- `AddToCartButton`: it reads only the `addItem` function. That function never
  changes, so the button does not render again.
- `CartLines`: it was not on the screen (the drawer was closed and this was not
  the `/cart` page), so it could not render.

## When CartLines is on the screen

Pressing `+` in the drawer logged both `CartBadge` and `CartLines`, because the
count and the list of items both changed.

The logs were removed after this test.
<!-- This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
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

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. -->
