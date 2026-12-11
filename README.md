# HeArt by Hargreaves

Product gallery and shop for visual artist Thomas Hargreaves. React front end,
Redux store, static build. Archived project, kept buildable.

## Commands

```sh
npm install
npm run dev      # dev server on http://localhost:3000
npm run build    # static output in dist/
npm run preview  # serve the built output
```

The dev server listens on 3000 because `src/store/actions/ProductActions.js`
falls back to fetching `http://localhost:3000/products` (a local json-server),
then to `public/db.json`.

## Notes

- Built with Vite. Migrated from Create React App 3.4.1 in December 2026; that
  toolchain accounted for 204 open Dependabot alerts and could no longer install
  (`react-cart-components` was unpublished from npm) or build (`node-sass` 4 does
  not support current Node).
- React stays on 16 so no component code needed rewriting.
- `react-paypal-express-checkout` declares a React 15 peer range and is
  unmaintained. `.npmrc` sets `legacy-peer-deps=true` so installs succeed; it
  works at runtime because it only uses prop-types.
- The PayPal sandbox client ID reads `VITE_PAYPAL_APP_ID` from `.env`.
