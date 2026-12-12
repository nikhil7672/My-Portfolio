# Nikhil Gurung — Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

Import this repository in Vercel and keep the detected Next.js framework settings. Vercel will use `npm install` and `npm run build`; the generated deployment will be ready at its assigned domain. The included résumé is served from `public/Nikhil Gurung Resume.pdf`.

The contact form validates its fields in the browser and opens a prefilled email draft. It does not send mail from a server; add a server-side email provider later if direct delivery is needed.
