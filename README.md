# Ovalbox Football Scoreboard – Team Event Update

This update builds on the existing Matchday design.

## Changes
- Added a Home/Away team selector when adding a match event.
- Events are now displayed in separate lanes below the corresponding team side, beside the timer area.
- Home and away team names wrap instead of being clipped behind the central score plaque.
- Team crests are enlarged by approximately 50% and positioned closer to the outside edges of their white panels.
- Title banner is narrowed to 70% of the display width and title typography is enlarged.
- Match timer area is shifted slightly downward.

## Deployment
Replace the existing application files in the GitHub repository with the files in this package, keeping the files in the repository root. Commit to the production branch and wait for Cloudflare deployment.

Firebase project and database rules remain unchanged. Existing OBS display URL remains `/display.html`.
