# GitHub Technical Test — Frontend (Next.js)

Next.js (App Router) interface that displays a GitHub profile. On every load it
fetches the data from the NestJS backend endpoint
(`GET /user/:username`) and renders a profile card.

## Run locally

The frontend calls the backend, so start the backend first
(see its README), then:

```bash
npm install
cp .env.example .env   # optional, defaults already point to localhost:4000
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable          | Required | Default                  | Description                                  |
| ----------------- | -------- | ------------------------ | -------------------------------------------- |
| `API_URL`         | no       | `http://localhost:4000`  | Base URL of the NestJS backend               |
| `GITHUB_USERNAME` | no       | `Ilumiant`               | GitHub username shown by default             |

Both are read on the server (Server Component), so they must be set in the
hosting platform's environment variables (not prefixed with `NEXT_PUBLIC_`).

## Deploy on Vercel

Next.js is a first-class framework on Vercel — no configuration needed.

1. Push this folder to a public GitHub repository.
2. Import the repo into [Vercel](https://vercel.com/new).
3. Set the environment variables:
   - `API_URL` → your deployed backend URL (e.g. `https://backend.vercel.app`)
   - `GITHUB_USERNAME` → `Ilumiant`
4. Deploy.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```
