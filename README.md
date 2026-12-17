# Ovalbox Football Scoreboard – Matchday Design

## Included updates
- 16:9 matchday broadcast layout inspired by the supplied reference.
- Ovalbox logo centred at the top.
- Editable title banner: Practice Match, League Match, KnockOuts, Quarter Finals, Semi Finals, Finals, Full Time, Half Time, Hydration Break.
- Home and away team names/logos with a central raised red score plaque.
- Larger match timer.
- Operator event controls for GOAL, SUBSTITUTE, RED CARD and YELLOW CARD, with player name.
- Latest three player events appear beneath the timer; latest five remain in the admin event list.
- Existing Firebase login, team logo uploads, score controls and timer controls retained.

## Deploy
Upload/replace the contents of this archive in the root of the GitHub repository connected to the existing Cloudflare deployment. Keep the files at the repository root. Commit the changes and wait for Cloudflare to deploy.

Do not change the Firebase project or database rules. Existing public display URL remains `/display.html`; admin remains `/admin.html`.

## OBS
Browser Source dimensions: 1920 × 1080.
