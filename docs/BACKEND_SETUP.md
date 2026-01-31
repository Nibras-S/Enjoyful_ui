
# Backend Setup Guide

To get the Enjoyful Life UAE catalog running with the local Express + SQLite backend, follow these steps:

## 1. API Installation
1. Navigate to the `enjoyful_api` directory.
2. Run `npm install` to install dependencies (Express, SQLite3, etc.).
3. Run `npm run dev` to start the development server. The database (`database.sqlite`) will be automatically initialized and seeded if it doesn't exist.

## 2. Frontend Configuration
Ensure the frontend is configured to point to the local API (default: `http://localhost:5000`).

## 3. Media Management
- **Provider**: Unsplash (Generic Placeholder Assets).
- **Workflow**: For this showcase, high-quality generic images from Unsplash are used to ensure a premium look without brand-specific dependencies.

## 4. Admin Authentication
By default, the Staff Portal uses the email `admin@enjoyfullife.ae` and password `admin123`. This is handled by the backend's auth controller.
