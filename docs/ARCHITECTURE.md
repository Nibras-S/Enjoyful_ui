
# Technical Architecture: Serverless CMS

## Backend Philosophy: BaaS (Backend-as-a-Service)
Unlike traditional apps with a custom Node.js/Python server, this project utilizes **Supabase** as a managed backend. 

### Key Benefits:
1. **Auto-Generated APIs**: Supabase automatically creates a RESTful API based on our PostgreSQL schema (`supabase/schema.sql`).
2. **Real-time Sync**: The frontend can subscribe to database changes (e.g., when an admin updates a product price).
3. **Built-in Auth**: JWT-based authentication for the Staff Portal is handled directly by Supabase Auth.

## Language & Logic Layer
- **Database Language**: PostgreSQL (SQL).
- **Frontend/Logic Language**: TypeScript.
- **Communication Layer**: The `@supabase/supabase-js` client library handles all queries, eliminating the need for a separate backend "language" or custom endpoints.

## Media Management
- **Provider**: Cloudinary.
- **Workflow**: 
  - Images are uploaded via the Cloudinary SDK.
  - The resulting HTTPS URLs are stored in the `products.images` array in Supabase.
  - The frontend fetches these URLs and utilizes Cloudinary's dynamic transformation (e.g., `q_auto`, `f_auto`) for performance.

## Root Directory Structure
```text
/
├── components/     # React UI components
├── docs/           # Documentation for humans and AI agents
├── supabase/       # SQL Schemas and DB migrations
├── App.tsx         # Root Application logic
├── constants.tsx   # Styling constants and initial mock data
└── types.ts        # TypeScript interfaces for DB parity
```
