# Fonts

## Display typeface — General Sans (intended)

The spec (`docs/BUILD-SOP.md` §4) calls for **General Sans** as the display
typeface. It could not be bundled during the Phase-1 build: Fontshare and the
CDN mirrors are blocked from the build environment, and General Sans is not
published to npm.

**Current stand-in:** Space Grotesk (via `next/font/google`), wired through the
`--font-display` CSS variable. It has the same heavy neo-grotesque presence for
the brutalist headline.

### Swapping in the real General Sans later

1. Download the woff2 files from https://www.fontshare.com/fonts/general-sans
   (weights 200 / 400 / 500 / 700) and place them in this folder.
2. Replace the `Space_Grotesk` import in `src/app/layout.tsx` with a
   `next/font/local` definition pointing at the woff2 files, keeping
   `variable: "--font-display"`.
3. No other component changes are needed — everything reads `--font-display`.
