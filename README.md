# Lorraine Quezada — Portfolio

<!-- Personal portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Deployable on Vercel.

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# Open http://localhost:3000

# 3. Build for production
npm run build
npm start
```

---

## How to edit content

**All portfolio content is in one file: `lib/data.ts`.**
Edit that file to update projects, experience, achievements, certifications, and contact info without touching any component.

---

## How to add a project

Open `lib/data.ts` and add an entry to the `projects` array:

```ts
{
  title: 'My New Project',
  tag: 'Web',            // used for badge color — see TAG_COLORS in Projects.tsx
  description: 'Short one-liner description.',
  bullets: [
    'What you built or contributed',
    'Key technical detail',
  ],
  tech: ['React', 'TypeScript'],
},
```

---

## How to swap the photo

Drop your photo at **`public/photo.jpg`** (any square JPG/PNG works). The Hero component renders it in a rounded circle. If the file is missing, a dashed placeholder is shown automatically.

---

## How to update the resume link

1. Drop your PDF at **`public/resume.pdf`**.
2. The Hero CTA button already links to `/resume.pdf` — no code change needed.

---

## How to change theme colors

All color tokens are CSS variables at the top of **`app/globals.css`**.
Edit `:root` for light mode and `[data-theme='dark']` for dark mode.
Every component reads from these variables — no per-component hex values.

---

## How to add a skill icon

Open `components/TechStack.tsx` and add to the relevant group in `SKILL_GROUPS`:

```ts
{ slug: 'react', label: 'React', variant: 'original' },
```

`slug` must match the [Devicons](https://devicons.github.io/devicon/) icon name.
`variant` defaults to `original`; falls back to `plain` automatically on error.

---

## Deploy to Vercel

```bash
# Push to GitHub, then import the repo at vercel.com/new
# Or deploy from CLI:
npx vercel
```

No extra Vercel config is required — `vercel.json` already sets `framework: nextjs`.

---

## Public folder

| File | Purpose |
|---|---|
| `public/photo.jpg` | Your headshot (shown in Hero) |
| `public/citu-logo.png` | School logo (shown in About education badge) |
| `public/resume.pdf` | Resume PDF linked from CTA button | -->
