# StudySprint

A small flashcard app. Create a deck, add cards, and study them with Leitner boxes: a right answer moves a card up a box (up to 5), and a wrong answer sends it back to box 1.

- [Live app](https://studysprint-gamma-two.vercel.app)
- [PRD](.scratch/studysprint/spec.md)
- [Tickets](.scratch/studysprint/issues)

Built with Next.js, Tailwind, Supabase Postgres and Vitest.

## Run it locally

1. Install packages: `npm install`
2. Create a Supabase project, then create the tables from [supabase/migrations](supabase/migrations):

   ```
   npx supabase login
   npx supabase link --project-ref YOUR-PROJECT-REF
   npx supabase db push
   ```

3. Create `.env.local` in this folder. Git ignores it, so keep it that way.

   ```
   SUPABASE_URL=your project URL
   SUPABASE_SECRET_KEY=your secret key
   ```

4. Start the app with `npm run dev` and open http://localhost:3000.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs the tests |
| `npm run lint` | Checks code style |
| `npm run typecheck` | Checks types |
| `npm run build` | Builds for production |

## Deploy

Import the repo into Vercel and set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as environment variables. Every push to `main` deploys.

There is no login, so anyone with the URL sees the same decks. Don't store private information in them.
