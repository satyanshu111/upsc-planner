# UPSC Planner 2027

A Vercel-ready preparation planner for UPSC CSE 2027 with lightweight username/password sign-in and no database.

## What is included

- Private sign-in using usernames/passwords from environment variables
- Optional signup using a shared signup code
- Signed HTTP-only session cookie
- Dashboard with Prelims/Mains countdowns and weekly study stats
- Personalized plan builder based on GS/Essay hours per day, excluding Optional
- Foundation, Pre-Prelims and Mains checklist plan
- Custom tasks inside each plan block
- Daily study log with subject-hour summaries
- Mock test tracker
- Spaced revision planner
- Current affairs note bank
- Essay and answer-writing log
- JSON export/import backup tools

## Personalized Plan

Open `Personalize`, enter the number of hours you can study for GS and Essay per day, excluding Maths Optional, then save. The app calculates:

- Weekly GS/Essay capacity
- Estimated remaining workload
- Projected completion dates for each block
- Tasks-per-week pace inside the Plan tab

The Plan tab will then show a personalized pace strip and per-block finish estimates.

The Reference tab also changes from the same settings. Its routine cards recalculate daily time splits for Foundation, Prelims revision, and Mains sprint using the user's GS/Essay hours per day.

## Local Development

From this folder:

```bash
npm run dev
```

Open:

```text
http://localhost:4177
```

If `.env.local` is not present, local development uses:

```text
username: satyanshu
password: planner2027
signup code: join2027
```

For your own local users, copy `.env.example` to `.env.local` and edit:

```text
PLANNER_USERS=satyanshu:YourPassword,friend:TheirPassword
SESSION_SECRET=replace-with-a-long-random-secret-at-least-24-characters
SIGNUP_CODE=join-code-for-your-small-group
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Create a new Vercel project.
3. Set the project Root Directory to:

```text
upsc-planner
```

4. Use framework preset `Other`.
5. Leave the build command empty. This app does not need a build step.
6. Add these environment variables in Vercel:

```text
PLANNER_USERS=satyanshu:YourStrongPassword,mentor:AnotherStrongPassword
SESSION_SECRET=a-long-random-string-with-at-least-24-characters
SIGNUP_CODE=a-private-code-for-new-users
```

7. Deploy.

## Password Format

For a small private group, plain passwords in `PLANNER_USERS` are the simplest option because Vercel stores environment variables server-side.

You can also store a SHA-256 password hash:

```text
PLANNER_USERS=satyanshu:$sha256$PASTE_SHA256_HEX_HASH_HERE
```

## No Database Behavior

There is intentionally no database. The sign-in protects access to the planner UI, while each user's planner data is stored in that browser's `localStorage`.

Signup also follows the no-database rule. Users created through the signup form are saved in a signed HTTP-only cookie on that browser, so they can log out and log back in from the same browser. For access across devices, either add the user to `PLANNER_USERS` in Vercel or sign up again on the second device using the signup code.

This means:

- Progress does not automatically sync across devices.
- Clearing browser data removes local planner progress.
- Clearing cookies removes signup-created local accounts on that browser.
- Use `Settings -> Export JSON` regularly for backup.
- Use `Settings -> Import JSON` to move progress to another browser or device.

If you later want cross-device sync, add a small storage layer such as Vercel KV, Supabase, Neon, or a simple Postgres table.
