
import { Product, Category } from './types';

export const COLORS = {
  primary: '#006d3e',
  secondary: '#00a35c',
  accent: '#ff4d4d',
  rating: '#facc15',
  text: '#1a1a1a',
  muted: '#666666',
  footerBg: '#004d2e',
};

// Fixed: Renamed to CATEGORIES to match expected imports in other files
export const CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Under ₹149', slug: 'under-149', status: 'active', image: 'https://images.unsplash.com/photo-1554034483-04fda0d3507b?auto=format&fit=crop&q=80&w=400', bgColor: '#2d3a8c', borderColor: '#2d3a8c' },
  { id: 'cat-2', name: 'Wipes', slug: 'wipes', status: 'active', image: 'https://images.unsplash.com/photo-1584043720379-b56cd9199c94?auto=format&fit=crop&q=80&w=400', bgColor: '#7dd3fc', borderColor: '#7dd3fc' },
  { id: 'cat-3', name: 'New Arrivals', slug: 'new-arrivals', status: 'active', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400', bgColor: '#f0fdf4', borderColor: '#059669' },
  { id: 'cat-4', name: 'Baby Skin Care', slug: 'baby-skin-care', status: 'active', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=400', bgColor: '#15803d', borderColor: '#15803d' },
  { id: 'cat-5', name: 'Baby Care', slug: 'baby-care', status: 'active', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=400', bgColor: '#a16207', borderColor: '#a16207' },
  { id: 'cat-6', name: 'Kids Care', slug: 'kids-care', status: 'active', image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=400', bgColor: '#facc15', borderColor: '#facc15' },
];

// Fixed: Renamed to PRODUCTS
export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: '99% Pure Water Unscented Baby Wipes Combo',
    subtitle: 'No.1 Choice of Dermatologists',
    mrp: 120.00, price: 84.00, discount: '-30%',
    rating: 4.7, reviewsCount: 712, suitability: '0+ months',
    category_id: 'cat-1', type: 'Wipes',
    is_active: true, is_best_seller: true,
    description: 'Mother Sparsh 99% Pure Water Unscented Baby Wipes are specially crafted for newborns.',
    images: ['https://images.unsplash.com/photo-1584043720379-b56cd9199c94?auto=format&fit=crop&q=80&w=800'],
    features: ['99% Pure Water', 'Plant-Based Fabric'],
    ingredients: ['Purified Water', 'Aloe Vera'],
    howToUse: ['Peel back label', 'Wipe', 'Reseal']
  },
  {
    id: 'p2',
    title: 'Premium Newborn Baby Gift Box',
    subtitle: 'Premium Gift Box for Baby',
    mrp: 180.00, price: 125.00, discount: '-30%',
    rating: 4.8, reviewsCount: 8, suitability: 'Newborns',
    category_id: 'cat-4', type: 'Combos',
    is_active: true, is_best_seller: true,
    description: 'A perfect blessings from nature box for newborns.',
    images: ['https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800'],
    features: ['Gift Ready'],
    ingredients: ['Natural Extracts'],
    howToUse: ['Unbox']
  }
];

// Fixed: Added BESTSELLERS export to resolve module not found error in Bestsellers.tsx
export const BESTSELLERS = [
  {
    id: 'b1',
    name: '99% Pure Water Wipes',
    tag: 'Dermatologically Tested',
    image: 'https://images.unsplash.com/photo-1584043720379-b56cd9199c94?auto=format&fit=crop&q=80&w=800',
    discount: '30% OFF',
    rating: 4.8,
    reviews: 712,
    mrp: 120,
    price: 84
  }
];

export const PARTNER_LOGOS = [
  { name: 'Amazon UAE', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  { name: 'Noon', url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Noon_logo.svg' },
  { name: 'Carrefour UAE', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Carrefour_logo.svg' }
];

export const FOOTER_LINKS = {
  shopNow: ['Baby Wipes', 'Unscented Baby Products', 'Detergent & Cleanser'],
  categories: ['Under AED 25', 'Baby', 'Kids', 'Premium Gifts'],
  usefulLinks: ['About Us', 'Contact Us', 'Our UAE Story', 'Terms & Conditions']
};

export const CONCERNS = [
  { title: 'Colic Relief', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=600' },
  { title: 'Dry Skin', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600' },
  { title: 'Hair Fall', image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?auto=format&fit=crop&q=80&w=600' },
];

// Fixed: Added primary property to ensure type compatibility in Testimonials.tsx
export const TESTIMONIALS = [
  { id: 't1', author: 'Ayesha K. (Dubai)', rating: 5, title: 'Perfect for DXB heat', content: "Lifesaver for my baby.", image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800', bgColor: '#d1e7dd', primary: true },
];
