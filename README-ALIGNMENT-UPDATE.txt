OVALBOX FOOTBALL SCOREBOARD – ALIGNMENT UPDATE

This update refines display.html only. It recreates the supplied reference layout in 16:9:
- centered Ovalbox logo at the top
- oversized bold italic red/black-gradient title banner
- two wide white team-name panels
- central red score plaque layered over the white panels
- score plaque is taller than the white team panels for stronger overlap
- larger timer beneath the score row
- match event chips along the bottom

Deployment:
1. Replace only display.html in the existing GitHub repository root.
2. Keep display.js, admin.html, admin.js, style.css, firebase-config.js and ovalbox-logo.png unchanged.
3. Commit to the production branch and wait for Cloudflare deployment.
4. Hard-refresh the OBS Browser Source / display webpage.

OBS browser source: 1920 x 1080 (16:9)
