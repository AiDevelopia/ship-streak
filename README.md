# Ship Streak

Post one line a day about what you built. Keep your streak. Everyone can see the work.

Ship Streak is the Build Season 1 project of [Developia Build In Public](https://build.aidevelopia.com): one community app, built in public, launching **Saturday 16 January 2027**.

## What v1 does

- Sign in
- Post a daily log
- See your streak (with time zones and rest days, so holidays don't break it)
- Leaderboard
- Public profile

Not in v1: teams, payments, a mobile app, notifications, AI features.

## Run it

You need Node.js 20 or newer. No keys, no database: it runs on sample data.

Make sure you have forked the repo first (See [CONTRIBUTING.md](CONTRIBUTING.md)). Then replace `<your-username>` with your GitHub profile username.

```bash
git clone https://github.com/<your-username>/ship-streak.git
cd ship-streak
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the app locally |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code style |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build` | Builds for production |

## Where things are

| Path | What's there |
|---|---|
| `src/app/` | Pages: home, `/log`, `/leaderboard`, `/u/[handle]` |
| `src/lib/sample-data.ts` | Made-up builders and logs |
| `src/lib/streak.ts` | Streak rules, with tests in `streak.test.ts` |
| `src/lib/data.ts` | Where pages get their data (sample data for now) |
| `src/lib/supabase.ts` | Supabase client, unused until the database task |

Stack: Next.js, React, TypeScript, Tailwind CSS, Supabase (later), Vitest.

## Help build it

New to GitHub? Start with [FIRST_TIME.md](FIRST_TIME.md). It takes about 15 minutes, in your browser.

Already comfortable? Pick a task from [the issues](https://github.com/AiDevelopia/ship-streak/issues), comment "I'll take this", and read [CONTRIBUTING.md](CONTRIBUTING.md). Design, writing, testing and clips count the same as code.

Just want to watch? Follow along in #ship-streak and join the Saturday calls.

Questions: the #ship-streak channel on our [Discord](https://build.aidevelopia.com).

## Safety

Use only this repo's link. We never ask for passwords, keys, wallet access or money.

## Licence

[MIT](LICENSE). You keep the copyright on your work and share it under this licence.
