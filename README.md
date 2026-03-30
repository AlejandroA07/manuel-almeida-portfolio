# Manuel Almeida — Portfolio

Minimalist portfolio built with React + Vite + TypeScript.

## Local dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Recommended setup (correct, modern Vite + Tailwind)

If you’re starting from an empty GitHub repo:

```bash
git clone <your-repo-url>
cd manuel-almeida-portfolio
npm create vite@latest . -- --template react-ts
npm install
```

Tailwind (this repo uses Tailwind v4 with the Vite plugin):

```bash
npm install tailwindcss @tailwindcss/vite
```

- Add the Tailwind Vite plugin in `vite.config.ts`
- Add Tailwind to your CSS (recommended in Tailwind v4): `@import "tailwindcss";`

## shadcn/ui (optional)

shadcn/ui is a great option if you want a consistent set of accessible components. It expects Tailwind + a config file + TS path aliases.

```bash
npx shadcn@latest init
```

Then add components as needed:

```bash
npx shadcn@latest add button
```

## Deployment (Vercel)

Create a new Vercel project from this GitHub repo.

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

That’s it — Vercel will deploy on every push to your default branch.
