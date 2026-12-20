# Nīti

Ancient counsel for modern life. Ask a life question and receive a calm, structured reading through the Bhagavad Gita and Kautilya's Arthashastra, powered by Gemini.

Made by Sushanta for people.

## What it does

- A one-page counsel desk: write your situation, pick both texts, the Gita, or the Arthashastra, and receive a structured reading.
- Each reading gives the heart of the matter, a Gita passage, an Arthashastra passage, three practical next steps, and one question to carry.
- Without a Gemini key, or when Gemini is busy or unreachable, a simple built-in guide answers instead. It runs locally (in the browser if the API cannot be reached) and the page clearly labels that reading as a built-in guide reading, not Gemini.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Connect Gemini

The site uses the built-in guide until `GEMINI_API_KEY` is set. If Gemini fails, the built-in guide takes over automatically. Do not commit the key.

- Create a key at [Google AI Studio](https://aistudio.google.com/api-keys).
- Add `GEMINI_API_KEY` as an environment secret in your local or hosting environment.
- Optional: set `GEMINI_MODEL`. The default is `gemini-3.8-flash`, with `gemini-flash-latest` as a fallback.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |

## Project map

- `app/page.tsx` — landing page
- `components/CounselDesk.tsx` — question form and reading view
- `app/api/guide/route.ts` — API route, validation, and rate limit
- `lib/gemini.ts` — Gemini request, prompt, schema, and safety rules
- `lib/local.ts` — simple built-in guide used when Gemini is not available
- `app/styles/` — base, counsel desk, reading, and section styles

## A note on the answers

Nīti offers reflective guidance from classical texts. It is not a therapist, doctor, lawyer, or financial adviser. The prompts ask Gemini to avoid invented citations and to point people toward qualified help or emergency services when needed.
