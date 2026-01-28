
-- MOTHER SPARSH UAE - SUPABASE SCHEMA

-- 1. Create Categories Table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  image TEXT,
  bg_color TEXT DEFAULT '#f8fafc',
  border_color TEXT DEFAULT '#e2e8f0',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  mrp DECIMAL(10,2) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  discount TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INTEGER DEFAULT 0,
  suitability TEXT,
  description TEXT,
  images TEXT[] DEFAULT '{}', -- Array of Cloudinary URLs
  features TEXT[] DEFAULT '{}',
  ingredients TEXT[] DEFAULT '{}',
  how_to_use TEXT[] DEFAULT '{}',
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_active BOOLEAN DEFAULT true,
  is_best_seller BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Row Level Security (RLS)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public Access: Anyone can view active categories and products
CREATE POLICY "Public Access Categories" ON categories FOR SELECT USING (status = 'active');
CREATE POLICY "Public Access Products" ON products FOR SELECT USING (is_active = true);

-- Admin Access: Only authenticated staff can modify data
CREATE POLICY "Admin Full Access Categories" ON categories 
  FOR ALL TO authenticated 
  USING (true) 
  WITH CHECK (true);

CREATE POLICY "Admin Full Access Products" ON products 
  FOR ALL TO authenticated 
  USING (true) 
  WITH CHECK (true);
