# Rishabh Pandey: portfolio

My personal site, live at **[zykosince94.github.io](https://zykosince94.github.io/)**: skills, career and personal
projects, with two browser games you can play on the page.

![The top of the portfolio, with the name and role beside a red horned mask](public/preview.png)

## Run it

You need Node.js 18 or newer.

```sh
npm install
npm start        # http://localhost:3000
npm test
npm run build    # production files in build/
```

## How it is built

React and TypeScript with Create React App, and plain CSS.

- `src/content.ts` holds all the text: skills, jobs, projects and links.
- `src/components/` has one component per part of the page.
- `src/styles.css` holds the styles, with the colours of the dark and light modes at the top.
- `public/games/` holds the Flash games, played with [Ruffle](https://ruffle.rs/).
- `public/demos/` holds read-only demos of [RealmStack](https://zykosince94.github.io/demos/realmstack/) and
  [Query Pulse](https://zykosince94.github.io/demos/query-pulse/).

## Credits and license

MIT, see [LICENSE](LICENSE). The site began from [Yuji Sato's](https://github.com/yujisatojr) portfolio template.
The font is [Inter](https://rsms.me/inter/), and the icons are Google's Material Icons.
