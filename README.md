## Amit — Developer Portfolio

Modern, dark-themed developer portfolio built with **React**, **TypeScript**, **TanStack Start (Router + SSR)**, **Tailwind CSS** and **Framer Motion**.

The site showcases projects, blog posts, and contact information with smooth page transitions and responsive layout.

---

### Tech stack

- **Framework**: React + TanStack Start (file-based routing, SSR)
- **Styling**: Tailwind CSS (v4) + custom design tokens
- **Animations**: Framer Motion
- **Tooling**: Vite, TypeScript, Vitest, Biome

---

### Getting started

Clone the repo and install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

---

### Available scripts

- **Development**
  - `npm run dev` – Start the Vite dev server.
  - `npm run preview` – Preview the production build locally.

- **Build**
  - `npm run build` – Build the client, SSR bundle, and Nitro server output.

- **Testing**
  - `npm run test` – Run unit tests via Vitest.

- **Linting & formatting**
  - `npm run lint` – Run Biome lints.
  - `npm run format` – Format the code with Biome.
  - `npm run check` – Run all Biome checks.

---

### Project structure (high level)

- `src/routes` – Route files managed by TanStack Router (entry pages, layout).
- `src/components` – Reusable UI components (layout shell, navigation, etc.).
- `src/sections` – Page sections like `Hero`, `BlogSection`, etc.
- `public` – Static assets (images, icons, etc.).

---

### Deployment

This app builds to a **Nitro** server bundle plus static assets under `.output/`.  
Any Node-compatible host that can run the generated server entry from `.output` can be used. A typical flow:

```bash
npm run build
# then run the generated server with your preferred process manager / host
```

Configure your platform to serve `.output/public` as static assets and use the server entry in `.output/server` for SSR.
