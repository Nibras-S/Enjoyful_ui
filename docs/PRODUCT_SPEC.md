# Product Ingestion Specification

This document defines the exact format required for the ZIP onboarding process.

## 1. ZIP File Structure
The ZIP can contain files in any folder structure, but the system specifically looks for:
- Exactly one Excel file (`.xlsx` or `.xls`).
- One folder containing image files.

## 2. Excel Columns (Metadata)
The system maps the following columns. Header names are case-insensitive.

| Header | Type | Description |
| :--- | :--- | :--- |
| `id` | String | **Required.** Unique SKU/Product ID (e.g., `P001`). |
| `title` | String | **Required.** Product name. |
| `subtitle` | String | Tagline or short info. |
| `mrp` | Number | Original price (e.g., `150.00`). |
| `price` | Number | Selling price after discount. |
| `discount` | String | Text label (e.g., `20% OFF`). |
| `rating` | Number | 0 to 5 (e.g., `4.5`). |
| `reviews` | Number | Number of reviews (e.g., `1200`). |
| `category` | String | Category ID (e.g., `baby`, `kids`). |
| `description`| Text | Main product story. |
| `suitability`| Text | Who is it for? |
| `features` | Text | List separated by `|` (e.g., `Soft|Organic`). |
| `ingredients`| Text | List separated by `|`. |
| `how_to_use` | Text | List separated by `|`. |

## 4. Title & Naming Strategy
A good title is critical for SEO and customer trust. Follow this formula:
**[Brand] [Product Type] - [Main Benefit/Size/Variant]**

*Example*: `Enjoyful Organic Baby Wash - Tear-Free 250ml`

**Checklist for Titles:**
- **No All Caps**: Use `Tear-Free`, not `TEAR-FREE`.
- **Include Key Feature**: If it's `Organic`, `Fragrance-Free`, or `SPF 50`, put it in the title.
- **Consistency**: Keep the same format for all products in a category.
- **Avoid Special Characters**: Use `-` or `|`, avoid `&`, `*`, or `#`.
Images are mapped to products based on their prefix.

- **Format**: `[Product ID]-[Index].[ext]`
- **Examples for ID `P001`**:
  - `P001-1.jpg` (Primary display image)
  - `P001-2.jpg` (Secondary gallery image)
  - `P001-3.png` (Additional detail image)

**Rules**:
1. The prefix (before the hyphen) must match the `id` column in the Excel exactly.
2. The index (after the hyphen) determines the order in the gallery.
3. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`.
