# HarshaVerse

An interactive first-person developer portfolio for Vesalapu Harsha Vardhan. The mansion connects a central living room to seven walkable exhibition rooms. Quick View at `/#portfolio` presents the same portfolio in a responsive, keyboard-accessible document.

## Run locally

Use Node.js 22 LTS or later and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Run the browser suite with `npm test`. It uses installed Google Chrome, starts its own local test server, and writes desktop and mobile screenshots to `test-results/`.

## Explore

Select the entrance door or the entrance button. Use WASD or the arrow keys to walk, drag to look, and click a floor area to walk toward it. Press P for pointer lock, E to interact, and Escape to release pointer lock or dismiss an exhibit. Touch devices use a joystick and swipe-to-look. The room map launches guided walks and reset returns to the living room. Reduced-motion mode uses direct room placement and immediate door changes.

## Code layout

- `src/house.tsx` builds the exterior, interconnected room shell, doors, furniture and displays from procedural geometry.
- `src/world.tsx` controls the camera, guided walks and Rapier player collision. The WebGL bundle loads separately from the portfolio. Room contents and exhibit textures load as visitors approach or enter.
- `src/data/` holds the shared portfolio catalog and room directory. `src/portfolio.tsx` renders the accessible portfolio and exhibit detail views.
- `src/main.tsx` provides the navigation, touch controls, graphics settings and WebGL fallback.

## Environment and contact

The site is static and requires zero environment variables or API services. The contact form composes a draft in the visitor’s email client. The direct email link is available in the Meeting Room and Quick View.

## Deploy

Import [Harsha_3D_Verse](https://github.com/Harshavardhan3011/Harsha_3D_Verse) as a new Vercel project. Use the Vite preset, `npm ci` as the install command, `npm run build` as the build command and `dist` as the output directory. See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## Source audit and asset rights

The read-only reference was [3D_portfolio at 8c59b41](https://github.com/Harshavardhan3011/3D_portfolio/tree/8c59b4106c5ff2bf944600b52ccac916b94d2c8c). The migration uses the project catalog, skills, résumé data, contact links and Journey certificate records. Screenshots, certificate scans, portraits, the original logo and the public résumé PDF come from the reference checkout. Files retain their original resolution. Public asset copies take precedence over parallel copies under `src/`. Illustrated project covers are identified as illustrations. Mansion geometry, screen layouts and procedural materials were created for this build.

The current résumé data says the B.Tech was completed at Avanthi's ST Theressa Institute of Engineering & Technology. Older project notes describe a pending graduation and use a shorter college name. The portfolio follows the current résumé data. Independent development and certificate dates are documented. The audited material did not establish employer roles, leadership appointments or hackathon results.

Source assets retain their respective ownership. The reference has no repository-wide asset license. The gaming room uses the documented interests and excludes third-party gameplay clips, anime art and GIFs whose reuse permission could not be established.
