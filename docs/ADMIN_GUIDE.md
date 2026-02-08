# JOYFUL® Staff Portal — Admin Guide

This guide explains how to manage the JOYFUL® product catalog via the Staff Portal.

## Access

- **Entry**: From the public site footer, click **Staff Portal Access**, or go directly to the admin login view.
- **Credentials**: Set in the backend `.env` file (`ADMIN_EMAIL` and `ADMIN_PASSWORD`).

## Tabs

### 1. Products

- **Bulk Onboard (ZIP)** — Fastest way to add many products. Prepare a ZIP with one Excel file and a folder of images; see [PRODUCT_SPEC.md](./PRODUCT_SPEC.md).
- **+ New Product** — Add a single product (title, price, category, images, description, features, etc.).
- **Edit** (pencil) — Update a product.
- **Delete** (trash) — Remove a product.
- **Bestseller** — Toggle “Featured?” / “★ Bestseller” for the home page.

### 2. Categories

- **+ New Category** — Create a category (name, slug, status).
- **Edit** / **Delete** — Update or remove a category.

Default JOYFUL categories (from seed): Face Care, Hair Care, Body & Skin Care, Shower & Bath, Baby Care, Specialty.

### 3. Uploads

- **Upload History** — List of all bulk upload runs (filename, date, total/success/failed).
- **Rejected count** — Click to see error details for failed rows. Fix the Excel and re-upload; existing products are updated, new ones added.

## Bulk onboarding (ZIP)

1. Prepare a ZIP containing:
   - One Excel file (`.xlsx` or `.xls`) with columns: `id`, `title`, `subtitle`, `mrp`, `price`, `discount`, `rating`, `reviews`, `category_id`, `description`, `suitability`, `features`, `ingredients`, `how_to_use`.
   - One folder of images named `[Product ID]-[Index].[ext]` (e.g. `P001-1.jpg`).
2. In the Staff Portal, open the **Products** tab → **Bulk Onboard (ZIP)**.
3. Select the ZIP and start the upload. Progress and errors stream in real time.
4. When done, check the **Uploads** tab for any rejected rows and fix the Excel if needed.

## Single image upload

When adding or editing a product, use the image area to upload one or more images. They are stored on the server and linked to the product.
