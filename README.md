# Ovalbox Football Scoreboard – Logo Edition

## Features
- Firebase Email/Password operator sign-in
- Live team names, scores and count-up timer using Firebase Realtime Database
- Upload separate home and away team logos in the admin panel
- Ovalbox logo displayed at the top centre of the public scoreboard
- Stadium-inspired dark scoreboard layout for OBS Browser Source

## Deploy/update on Cloudflare
This is a static site. Upload the **contents of this `public` folder** to the root of the GitHub repository connected to your Cloudflare deployment. Keep the files at the repository root so `/admin.html`, `/display.html`, `/admin.js`, `/display.js`, `/style.css`, `/firebase-config.js` and `/ovalbox-logo.png` resolve. Commit the changes and wait for Cloudflare to redeploy.

If your current Cloudflare project is a Worker with static assets, keep the existing static asset configuration and replace the deployed files through the connected Git repository. Do not create a second deployment unless necessary.

## URLs
- Admin: `https://YOUR-HOST/admin.html`
- OBS display: `https://YOUR-HOST/display.html`

OBS Browser Source: 1920 × 1080.

## Firebase requirements
- Enable Email/Password in Firebase Authentication.
- Create operator users manually in Firebase Authentication.
- Realtime Database rules must allow public read of `/match` and authenticated writes. Example MVP rule:

```json
{
  "rules": {
    "match": { ".read": true, ".write": "auth != null" }
  }
}
```

Do not enable public user registration. For production, further restrict writes to specific operator UIDs.

## Team logo uploads
The admin panel resizes uploaded image files to a maximum 360px dimension and stores a compressed WebP/PNG data URL in the match record. Each logo is limited to approximately 180 KB after compression. Use square or crest-shaped transparent PNG/WebP images for best results.
