This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## Contact form (SendGrid)

This project sends contact-form messages via a Next.js Route Handler at `src/app/api/contact/route.ts` using SendGrid.

### 1) Create a SendGrid account (free tier)

- Create an API key in SendGrid
- Verify a Sender Identity (Single Sender) or set up Domain Authentication

### 2) Set environment variables

Create a `.env.local` file in the project root (do **not** commit it) and set:

- `SENDGRID_API_KEY`: your SendGrid API key
- `CONTACT_TO_EMAIL`: the inbox you want to receive messages at (your email)
- `CONTACT_FROM_EMAIL`: a verified sender email in SendGrid (must be verified)

Example:

```bash
SENDGRID_API_KEY=SG_xxxxx
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=verified-sender@your-domain.com
```

### 3) Run locally

```bash
npm run dev
```


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
