# JOYFUL® Product Ingestion Specification

Format required for bulk onboarding (ZIP upload) into the JOYFUL® catalog.

## 1. ZIP structure

The ZIP can use any folder layout. The system expects:

- **Exactly one** Excel file (`.xlsx` or `.xls`).
- **One folder** that contains the image files.

## 2. Excel columns (metadata)

Header names are case-insensitive.

| Header       | Type   | Description |
|-------------|--------|-------------|
| `id`        | String | **Required.** Unique product ID (e.g. `P001`, `EF001`). |
| `title`     | String | **Required.** Product name. |
| `subtitle`  | String | Tagline or short info. |
| `mrp`       | Number | Original price (e.g. `150.00`). |
| `price`     | Number | Selling price. |
| `discount`  | String | Label (e.g. `20% OFF`, `-15%`). |
| `rating`    | Number | 0–5 (e.g. `4.5`). |
| `reviews`   | Number | Review count. |
| `category_id` | String | Category ID. Use: `face-care`, `hair-care`, `body-skin-care`, `shower-bath`, `baby-care`, `specialty`. |
| `description` | Text | Main product description. |
| `suitability` | Text | Who it’s for (e.g. “All skin types”). |
| `features`  | Text | Pipe-separated (e.g. `Soft \| Organic \| Hypoallergenic`). |
| `ingredients` | Text | Pipe-separated. |
| `how_to_use` | Text | Pipe-separated steps. |

**Note:** The backend also accepts a column named `category` or `Category` and maps it to category; for JOYFUL we use the slugs above.

## 3. Image naming

Images are matched to products by prefix:

- **Format**: `[Product ID]-[Index].[ext]`
- **Examples** (product id `EF001`):
  - `EF001-1.jpg` — main image
  - `EF001-2.jpg` — second image
  - `EF001-3.png` — third image

**Rules:**

- The part before the hyphen must match the Excel `id` exactly.
- The number after the hyphen sets the gallery order.
- Supported: `.jpg`, `.jpeg`, `.png`, `.webp`.

## 4. Title and naming (SEO / trust)

**Suggested formula:**  
`[Brand] [Product type] — [Benefit / size / variant]`

*Example:* `EnjoyFullLife Vit C Foaming Face Wash - 100ml`

- Use normal casing (e.g. `Tear-Free`, not `TEAR-FREE`).
- Include a key benefit or variant (e.g. Organic, Fragrance-Free, size).
- Keep format consistent within a category.
- Avoid `&`, `*`, `#`; use `-` or `|` if needed.

## 5. JOYFUL categories (reference)

| ID / Slug       | Name               |
|-----------------|--------------------|
| `face-care`     | Face Care          |
| `hair-care`     | Hair Care          |
| `body-skin-care`| Body & Skin Care   |
| `shower-bath`   | Shower & Bath      |
| `baby-care`     | Baby Care          |
| `specialty`     | Specialty          |

Use these `category_id` values in Excel so products appear in the correct category on the site.
