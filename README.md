# HUSS HUSS HUSS ($HUSS)

Responsive single-page launch site built with Vite, React, TypeScript, and Tailwind CSS. The layout uses the five supplied images for the feather mark, hero, lore card, gallery, and neighborhood launch section.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`. Deploy the generated `dist/` folder to any static host.

## Launch day

Open `src/config.ts` and paste the deployed Robinhood Chain contract address into `CONTRACT_ADDRESS`. Paste its explorer URL into `EXPLORER_URL`. The contract readout and copy actions update from those values.

The archive contains the hero artwork as a JPEG (`IMG_1141.jpg`) even though `promp.txt.txt` lists it as `.webp`; the site references the supplied bytes with their working JPEG extension. The public asset filenames follow the prompt for the other four images.
