# Sales Report

Design-review prototype: a report of flight ticket and travel package sales and refunds by city, plus a popup to add numbers.
There is no backend and no login. Records and filters live in your browser's localStorage.

```bash
npm install
npm run dev
```

`npm test`, `npm run lint` and `npm run build` run the checks. A push to `main` deploys to GitHub Pages.

City lists (`public/cities`) come from [GeoNames](https://www.geonames.org), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
via the `all-the-cities` 3.1.0 package. They hold places with about 1,000 people or more; some spellings were simplified.
