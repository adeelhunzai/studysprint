# 02: Deploy to Vercel

**What to build:** The app is live at a public URL, saving to Supabase, and every push to main redeploys it.

**Blocked by:** 01 (Create and list decks).

**Status:** ready-for-human (needs the owner's Vercel and Supabase accounts)

**PRD:** Implementation Decisions

- [ ] The GitHub repo is imported into Vercel
- [ ] The Supabase URL and secret key are set as Vercel environment variables, and are not in the repo
- [ ] A deck created on the live URL is still there after a reload
- [ ] A push to main starts a new deployment
