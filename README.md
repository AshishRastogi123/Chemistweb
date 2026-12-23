# ChemistWeb

Run `npm ci` and `npm run dev` for local development. Use `npm run build` for the static site in `dist/` and `npm run preview` to inspect it. Run `npm test` for the Playwright smoke test with Microsoft Edge installed.

Edit sample stores, testimonials, features, pricing and FAQs in `src/data.js`. Confirm domain fees and GST invoicing terms and replace sample reviews before publishing.

The Contact component in `src/main.jsx` only updates local state. Connect its submit handler to your lead API and replace the mock confirmation before accepting real enquiries. The sample storefronts in `src/Storefront.jsx` do not send orders or files.
