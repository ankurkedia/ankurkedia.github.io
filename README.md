# Ankur & Nikita – Wedding Invitation

Static site: `index.html` + `assets/`. No build step.

## Before deploying
1. In `index.html` replace `https://YOUR-USERNAME.github.io/ankur-nikita-wedding/` (og:url, og:image, twitter:image) with your real URL.
2. RSVP number is `CFG.rsvp` in the script at the bottom (currently 8955580681). Change it there and in the visible button label.
3. Calendar end times: Reception 10:00 PM (confirmed). Sangeet 10:00 PM and Ceremony 3:15 PM are placeholders – edit `assets/ankur-nikita-wedding.ics`.

## RSVP Google Form (optional)
1. script.google.com > New project > paste `apps-script/rsvp-form.gs`.
2. Run `createRsvpForm` and approve permissions.
3. Open Execution log for the form and sheet URLs.

## GitHub Pages
```
git init && git add . && git commit -m "Wedding invitation"
git branch -M main
git remote add origin https://github.com/<you>/ankur-nikita-wedding.git
git push -u origin main
```
Repo Settings > Pages > Deploy from branch `main` / root. `.nojekyll` is included. Share the link only after you approve.
