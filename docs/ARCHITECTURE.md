
# Technical Architecture: Express + SQLite

## Backend Philosophy: Local Lightweight API
This project utilizes a custom **Express.js** backend with a local **SQLite** database for data persistence, specifically designed for the UAE showcase environment.

### Key Components:
1. **Express REST API**: A structured Node.js server handling CRUD operations for products and categories.
2. **SQLite Database**: A file-based relational database (`database.sqlite`) ensuring high-performance local storage without external dependencies.
3. **TypeScript Models**: Strongly typed schema definitions using SQLite3 and TypeScript for robust data handling.

## Language & Logic Layer
- **Database Layer**: SQLite3.
- **Backend Framework**: Express.js (TypeScript).
- **Communication Layer**: Standard `fetch` API calls from the frontend to the Express endpoints.

## Media Management
- **Provider**: Unsplash (Generic Placeholder Assets).
- **Workflow**: 
  - High-quality generic lifestyle images are pulled from Unsplash to maintain a premium look.
  - Category banners utilize high-resolution nature and baby-focused photography.

## Root Directory Structure
```text
/
├── enjoyful_api/    # Express + SQLite Backend
├── enjoyful_ui/     # React + Vite Frontend
│   ├── src/         # UI Components and Logic
│   ├── docs/        # Technical Documentation
│   └── ...
```
