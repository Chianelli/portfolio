# Luan Chianelli — Data & BI Portfolio

Personal portfolio of Luan Chianelli, data and business intelligence analyst. Live at **https://luanchianelli.com**.

Built with Next.js, TypeScript and hand-made SVG charts. Exported as a static site and published with GitHub Pages.

## Case study: Online Retail II

The retail case study uses the public [Online Retail II](https://archive.ics.uci.edu/dataset/502/online+retail+ii) dataset (UCI). The cleaned summary the charts read is in `src/data/online-retail.json`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Publish

Every push to `main` builds the site and publishes it through GitHub Actions (`.github/workflows/deploy.yml`). The custom domain is set in `public/CNAME`.
