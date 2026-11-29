# Santhosh Krishnan M — Portfolio

Black-and-white personal portfolio built with React + Vite and components from [React Bits](https://reactbits.dev).

## Run it

```bash
npm install
npm run dev          # local dev server
npm run build        # production build in dist/ (deploy to GitHub Pages, Vercel, Netlify)
npm run build:single # one self-contained dist-single/index.html
```

## Edit content

All text (projects, skills, achievements, contact links) lives in `src/data.js`.
Your photo is `src/assets/me.jpg` and the résumé download is `src/assets/Santhosh_Krishnan_Resume.pdf`.

## React Bits components used

| Where | Component |
| --- | --- |
| Hero background | FaultyTerminal (white tint) |
| Name / labels | DecryptedText, ShinyText, RotatingText |
| Photo card | ProfileCard (grayscale) |
| Buttons | StarBorder, Magnet |
| Scroll band | ScrollVelocity |
| Section titles | ScrollFloat |
| About text | ScrollReveal |
| Stats | CountUp |
| Cards | SpotlightCard |
| Scroll-in reveals | AnimatedContent |
| Skills marquee | LogoLoop |
| Contact title | SplitText |
| Navigation | Dock |
| Cursor / clicks | TargetCursor, ClickSpark |

Small local tweaks to the copied components: neutral grey (no purple) tints in Dock and ProfileCard, and a `y: 0` pin in ScrollFloat so section titles never get stuck off-screen after a layout refresh.

React Bits is licensed MIT + Commons Clause by David Haz.
