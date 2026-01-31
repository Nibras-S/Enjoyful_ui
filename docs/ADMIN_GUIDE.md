# Staff Portal Guide

The Staff Portal is the central hub for managing the UAE product catalog.

## Accessing the Portal
1. Scroll to the bottom of any public page.
2. Locate the **"Staff Portal Access"** link in the "UAE Operations" column of the footer.
3. **Mock Credentials**:
   - **Email**: `admin@enjoyfullife.ae` (Default)
   - **Password**: `admin123`

## Managing Inventory
The dashboard provides a professional data-table view for CRUD (Create, Read, Update, Delete) operations.

### 1. Adding a Product
Click the **"+ Add New Product"** button. A modal will appear allowing you to define:
- Title & Subtitle (Tagline)
- Pricing (AED) and MRP
- Category assignment (Baby, Kids, etc.)

### 2. Bestseller Placement
The "Status" column contains a toggle for **"Mark Bestseller"**. 
- Toggling this to "★ Bestseller" will automatically push the product to the **"Our Bestsellers"** section on the public Home page.

### 3. Editing/Deleting
- Use the **Pencil Icon** to modify existing product metadata.
- Use the **Trash Icon** to remove a product from the UAE catalog. *Note: This is an in-memory deletion and will reset on page refresh.*

## Security Notes
The current implementation uses a simulated authentication flow. In a production environment, this would be replaced with a JWT-based Auth provider or NextAuth.js.
