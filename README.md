# Top Interiors India – React (Vite)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

Routes: `/` home, `/vendors`, `/architects`, `/open-inquiries` (placeholder), `/login`, `/sign-up`.

- `src/data.js` – states/cities, categories, testimonials and the **sample** vendor/designer data (replace with your real data or an API).
- `src/pages/Listing.jsx` – filters, result count and pagination (all computed from the data).
- `src/index.css` – all styles (rem-based, scales with screen width).
- Hero and city photos are gradient placeholders; drop real images into `src/assets` and use them in `Home.jsx` / `index.css`.
