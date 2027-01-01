# Contributing to Ship Streak

Thanks for building with us. This is volunteer work, not a job offer.

**Never used GitHub?** Start with [FIRST_TIME.md](FIRST_TIME.md): add your name to the contributors list, all in your browser.

## Before you start

You need an approved builder profile: [apply here](https://build.aidevelopia.com/developers/apply). It's free, and beginners are welcome.

## Take a task

1. Find an open [issue](https://github.com/AiDevelopia/ship-streak/issues). New to this? Look for the `good first issue` label.
2. Comment "I'll take this". It's yours once you're assigned.
3. One task at a time. Small is 1 to 3 hours, medium is up to a day.
4. Post an update on the issue within 3 days. If we don't hear from you, we ask once, and 48 hours later the task opens up again. 24 to 26 December and 31 December to 1 January don't count.

## Make the change

1. Fork the repo and clone your fork.
2. Make a branch: `git checkout -b 12-leaderboard` (issue number, then a short name).
3. Make your change. Keep it to the one task.
4. Before you push, run:

   ```bash
   npm run lint && npm run typecheck && npm test && npm run build
   ```

5. Open a pull request into `main`. Say which issue it closes (`Closes #12`) and add a screenshot if something looks different.

We aim to review within 48 hours (outside the holiday days above). Only maintainers merge.

## Good to know

- AI tools are fine if you can explain the work. Only submit what you have the right to share.
- Never commit keys or passwords. `.env.local` stays on your computer.
- Not code? Design, writing, testing, clips and launch work all count. Attach files or links to the issue.

## Credit and certificates

Finish at least one accepted task by Friday 15 January 2027 and you get a certificate and a place on the credits page. Adding your name to [CONTRIBUTORS.md](CONTRIBUTORS.md) counts. Accepted means merged, or marked done on its issue by a maintainer. It states your name, what you did, the date and a link to the proof. It's issued by the Developia community, not an accredited qualification.

We only publish the name or handle you approve. Under 18: handle only, no photo. You can ask us to remove your name later.

Questions: ask in #ship-streak on Discord or on the issue.
