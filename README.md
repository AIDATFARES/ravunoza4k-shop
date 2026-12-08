# Ravunoza4K website

Website for **Ravunoza4K**: https://www.ravunoza4k.shop/ (www is the canonical host).

Next.js App Router, JavaScript only, `trailingSlash: true`.

- `src/config/site.js` and `src/config/pricing.js`: brand, confirmed facts and prices.
- `src/data/*`: FAQ, guides, help, legal and the two blog posts.
- `npm run assets` rebuilds the logo, icons, OG image and blog covers.

Deploy on Vercel: `www.ravunoza4k.shop` is the production domain and `ravunoza4k.shop` redirects (308) to it.
