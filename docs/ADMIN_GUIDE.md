# Admin Guide: Product Management

Welcome to the Enjoyful Life Admin Portal. This guide explains how to manage your product catalog.

## Authentication
- **URL**: `/admin`
- **Credentials**: Managed via the backend `.env` file (`ADMIN_EMAIL` and `ADMIN_PASSWORD`).

## 1. Bulk Onboarding (Recommended)
This is the fastest way to add 100+ products at once.

### Step A: Prepare the ZIP file
Create a folder containing:
1. **Metadata**: An Excel file (`.xlsx`) with product details.
2. **Images**: A subfolder containing all product photos.

### Step B: Naming Convention
- **Product ID**: Must match between Excel and Image Filename.
- **Image Rule**: `[ID]-[index].[ext]`
  - `001-1.jpg` (Main Cover)
  - `001-2.png` (Gallery Photo)

### Step C: Upload
1. Go to the **Products** tab.
2. Click **Bulk Onboard (ZIP)**.
3. Select your ZIP file and click **Initialize**.
4. Watch the real-time log for status.

## 2. Managing History & Errors
If some products fail to upload:
1. Go to the **Uploads** tab.
2. Find your recent upload in the list.
3. Click the red **Rejected** number.
4. View the exact Product ID and Error reason.
5. Fix the Excel and re-upload (it will skip successful ones and only update the fixes).

## 3. Single Product Management
- **Add New**: Click "+ New Product" for manual entry.
- **Edit**: Click the pencil icon on any product row.
- **Bestsellers**: Click the star icon to toggle a product's "Bestseller" status on the home page.
