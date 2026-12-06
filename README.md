# Mindfully Move: how to publish

This folder is the whole website. There is nothing to install or build.

- `index.html`: home page (logo and introduction)
- `move.html`: Take a moment (guided player; `move.html?ex=walk` opens a given exercise)
- `exercises.html`, `how.html`, `moments.html`, `join.html`: the other pages
- `styles.css`: the look, shared by every page
- `app.js`: exercises and code, shared by every page
- `favicon.svg`: the small sun icon shown in the browser tab

The site deploys automatically: Netlify publishes every push to `main` (no build command, publish directory `.`).

## Publish on Netlify (about 5 minutes)

1. Sign in at https://app.netlify.com
2. Go to **Sites**, then **Add new site**, then **Deploy manually**.
3. Drag this whole folder (the unzipped `mindfully-move-site` folder) onto the page.
4. Netlify gives you a link such as `random-name.netlify.app`. To rename it, go to **Site configuration**, then **Change site name**. For example, `mindfullymove` gives you `mindfullymove.netlify.app`.

To update the site later, open the site in Netlify, go to **Deploys**, and drag the folder in again.

## Mailing list sign-ups

The sign-up form uses Netlify Forms, so it works on Netlify with no extra setup.

- After your first deploy, check that **Forms** is enabled under **Site configuration**, then **Forms** (turn on form detection if asked), and deploy again.
- Sign-ups appear under **Forms**, then **mailing**. You can download them as a CSV file, or add an email notification so you hear about each new one.
- To send newsletters, import that CSV file into an email tool such as Mailchimp or Buttondown.
- The form only works on the live Netlify site, not when you open the file straight from your computer.

## Moments, streaks and ratings

These are saved in each visitor's own browser on their own device. No account is needed, and nothing is sent to you. If someone clears their browser data or switches devices, their history starts over.

Logging in across devices needs a sign-in service and a database. Supabase is a good free option. That can be added later without changing the design.
