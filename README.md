# Ovalbox Football Scoreboard – Team Logo Layout Update

## Changes
1. Removed the home and away logos from the white team-name bars.
2. Moved each team's logo to either side of the match-title banner.
3. Home team name is left-aligned; away team name is right-aligned.
4. White team-name bars now use the available panel space, with inner padding to keep text clear of the central score plaque.
5. Match event lanes are shifted downward by approximately 2.2vh to create more separation from the timer.

## Deployment
Replace the existing application files in the GitHub repository with the files in this package, keeping all files in the repository root. Commit to the production branch and wait for Cloudflare deployment.

Firebase project, authentication, database rules, and event data structure are unchanged. Existing OBS URL remains `/display.html`.
