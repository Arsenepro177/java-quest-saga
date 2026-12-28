# Clash of Devs

Learn JavaScript and Python by fighting. Hands-on lessons go from beginner to professional, and in live code duels the first player to solve the problem wins.

**Play:** https://questsaga.vercel.app

## Features

- **Live duels**: matchmaking by level, a shared clock, and your opponent's progress as it happens. A computer opponent is always available.
- **Real code execution**: JavaScript and Python run in a Web Worker in the browser, against real tests.
- **Progression**: each level is a series of specific battles. Trophies, leagues and a leaderboard.
- **16 lessons and 40 challenges**: fundamentals, algorithms, data systems, APIs and professional standards.
- **Guest mode**: lessons and battles against the computer work without an account.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Supabase (Postgres functions, row level security, auth), Pyodide and CodeMirror.

## Getting started

```sh
npm install
npm run dev     # http://localhost:8080
npm test        # game rules and exercise checks (needs python3)
npm run build
```

## Database

Matchmaking, results, levels and the leaderboard are refereed by Postgres functions. Run the files in `supabase/migrations` in order. On a database that already has the arena, only the newest file is needed: `20261228200000_arena_english.sql`. Without the arena migrations, the app falls back to battles against the computer.

## Deployment

The site is a static Vite build hosted on Vercel from the `main` branch. `vercel.json` sends every page to `index.html`; without it, reloading a page returns a 404. In Supabase, set the site's address under Authentication, URL Configuration, Site URL.

## Project structure

| Path | Role |
| --- | --- |
| `src/lib/arena/challenges.ts` | Battle challenges (5 categories, 4 tiers) |
| `src/lib/arena/rules.ts` | Levels, series and trophies, mirrored by the SQL functions |
| `src/lib/arena/backend.ts` | Online referee (Supabase) and local referee (guests) |
| `src/lib/training.ts` | Lessons |
| `src/lib/runner/` | Code execution in a Web Worker |
| `src/pages/` | One file per route |

To add a challenge, write it in `challenges.ts`, insert it into `arena_challenges` in a new migration, and add its solution to `tests/solutions.py`.

## Known limitation

Code runs in the player's browser, which reports how many tests passed. The database decides the winner, the clock and the rewards, but a determined cheater could report a false success. Competitive play for real stakes would need the code to be replayed on a server.
