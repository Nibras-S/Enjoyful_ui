# JOYFUL® Frontend

React 19 + Vite + Tailwind CSS frontend for the JOYFUL® catalog — *Where joy meets care.* Designed & developed for the UAE.

## Run locally

1. **Install dependencies**
   ```bash
   cd enjoyful_ui
   npm install
   ```

2. **API URL**  
   The app talks to the backend at `http://localhost:5000/api` by default. To override:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   Create a `.env` file in `enjoyful_ui/` if needed.

3. **Start dev server**
   ```bash
   npm run dev
   ```
   Open the URL shown (e.g. `http://localhost:5173`).

4. **Backend**  
   Ensure the [enjoyful_api](../enjoyful_api) server is running so products and categories load.

## Scripts

| Script         | Description        |
|----------------|--------------------|
| `npm run dev`  | Start Vite dev server. |
| `npm run build`| Production build to `dist/`. |

## Structure

- **Public**: Home, category listing, product detail. JOYFUL branding and tagline throughout.
- **Admin**: Staff login and dashboard (products, categories, bulk upload, upload history). Reach via footer “Staff Portal Access” or direct navigation.

## Brand

- **Primary**: JOYFUL® — “Where joy meets care.”
- **Palette**: Violet primary (#7C3AED), yellow accent; category accents (baby blue, home teal, glow red, days maroon).
- **Categories**: Face Care, Hair Care, Body & Skin Care, Shower & Bath, Baby Care, Specialty.

See `docs/` for architecture, admin guide, and product ingestion spec.
