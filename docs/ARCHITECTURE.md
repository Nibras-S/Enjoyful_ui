# JOYFUL® Website — System Architecture

## Tech stack

- **Frontend**: React 19, Vite, Tailwind CSS, TypeScript
- **Backend**: Node.js, Express 5, TypeScript
- **Database**: SQLite 3 (`enjoyful_api/database.sqlite`)
- **Brand**: JOYFUL® — *Where joy meets care.* (UAE)

## High-level flow

```
Browser (React)  ←→  Express API  ←→  SQLite + uploads/
```

- Public pages (Home, Listing, Product Detail) and Staff Portal (Login, Dashboard) are in one React app; view state and navigation are in `App.tsx`.
- Data is loaded from the API on mount; categories and products are kept in React state and passed down.
- Admin actions (CRUD, bulk upload, image upload) call protected API routes with JWT from `localStorage`.

## Core workflows

### 1. Bulk upload (ZIP)

- **Transport**: Multipart form data to `POST /api/products/bulk`.
- **Backend**: Extract ZIP → parse Excel → match images by `[id]-[index].ext` → upsert products → write `upload_history`.
- **Frontend**: Uses chunked response; reads NDJSON stream and updates progress/errors in the dashboard.

### 2. Authentication

- **Login**: `POST /api/auth/login` with email/password → JWT.
- **Storage**: Token in `localStorage` as `admin_token`.
- **Usage**: `Authorization: Bearer <token>` on all protected requests.

### 3. Images

- **Upload**: `POST /api/upload` (multipart) → file saved under `enjoyful_api/uploads/`.
- **URLs**: Served at `http://[host]:[port]/uploads/<filename>`. Frontend uses `getUploadsBaseUrl()` to build full URLs when needed.

## Data model (SQLite)

- **categories**: id, name, slug, status, image, bg_color, border_color, created_at
- **products**: id, title, subtitle, mrp, price, discount, rating, reviews_count, suitability, description, images (JSON), features, ingredients, how_to_use (JSON), category_id, is_active, is_best_seller, is_new_arrival, created_at, updated_at
- **upload_history**: id, filename, total_records, successful_records, failed_records, errors (JSON), created_at

## Frontend structure

- **App**: Data fetch, view state (HOME / LISTING / DETAILS / ADMIN_*), handlers for navigation and category/product selection.
- **Pages**: HomeView, ListingView, ProductDetailView, AdminLogin, AdminDashboard.
- **Layout**: PublicLayout (Header with JOYFUL logo, Footer with tagline and Staff Portal link), TrustBadges, floating buttons.
- **Components**: JoyfulLogo, ProductCard, ProductGallery, ProductInfo, etc. JOYFUL palette (violet primary, category colors) applied across the UI.

## Backend structure

- **Routes**: `authRoutes` (login), `catalogRoutes` (products, categories, upload, bulk, upload history).
- **Controllers**: authController, catalogController (CRUD + bulk + history).
- **Middleware**: auth (JWT), validate (Zod), upload (Multer), errorHandler.
- **DB**: SQLite via `config/db.ts`; schema and seed in `models/schema.ts` and `models/seed.ts`.
