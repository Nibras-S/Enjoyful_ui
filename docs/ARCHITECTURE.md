# System Architecture: Enjoyful Life Website

## Tech Stack
- **Frontend**: React 19 + Vite + Tailwind CSS
- **Backend**: Node.js + Express 5
- **Database**: SQLite 3 (stored locally in `enjoyful_api/enjoyful.db`)

## Core Workflows

### 1. Ingestion (Bulk Upload)
- **Transport**: ZIP over Multipart Form Data.
- **Processing**:
  1. ZIP extracted to temp directory.
  2. Excel parsed via `xlsx` library.
  3. Images mapped via regex to `product_id`.
  4. Database Upsert (`INSERT ... ON CONFLICT DO UPDATE`).
- **Real-time Status**: Uses `Transfer-Encoding: chunked` to stream JSON progress logs from backend to frontend `ReadableStream` reader.

### 2. Authentication
- **Method**: JWT (JSON Web Tokens).
- **Storage**: Tokens stored in `localStorage`.
- **Protection**: `auth` middleware on all sensitive API routes.

### 3. Image Serving
- **Storage**: Local filesystem at `enjoyful_api/uploads/`.
- **Static Access**: Served via `express.static` at `http://[host]:[port]/uploads/`.

## Data Model (SQLite)
- `products`: Primary catalog data (includes JSON strings for images, features, ingredients).
- `categories`: Hierarchy management.
- `upload_history`: Tracking metrics for every ZIP onboarding session.
