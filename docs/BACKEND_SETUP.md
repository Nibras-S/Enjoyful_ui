
# Backend Setup Guide

To get the Mother Sparsh UAE catalog running with real data, follow these steps:

## 1. Supabase Setup
1. Create a new project at [database.new](https://database.new).
2. Open the **SQL Editor** in the Supabase Dashboard.
3. Copy the contents of `supabase/schema.sql` from this project.
4. Run the script to create the `categories` and `products` tables and set up Row Level Security.
5. In **Project Settings > API**, copy your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.

## 2. Cloudinary Setup
1. Create a free account at [Cloudinary](https://cloudinary.com).
2. Go to **Settings > Upload** and create an "Unsigned Upload Preset" named `mothersparsh_uae`.
3. This allows the Admin Dashboard to upload images directly from the browser to your media library.

## 3. Environment Integration
The application uses these credentials via standard environment variables. In the Next.js frontend, ensure you have:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`

## 4. Admin Authentication
By default, the Staff Portal uses the email `admin@mothersparsh.ae`. You must go to the **Auth** tab in Supabase and "Invite User" or manually create this user with the password `admin123` to enable secure login.
