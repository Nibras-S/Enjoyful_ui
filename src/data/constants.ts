import { Product, Category } from '@/types';

export const BRAND_TAGLINE = 'Where joy meets care.';

export const COLORS = {
    primary: '#7C3AED',
    secondary: '#0D9488',
    accent: '#DC2626',
    rating: '#FACC15',
    text: '#1a1a1a',
    muted: '#666666',
    footerBg: '#4C1D95',
    baby: '#0EA5E9',
    home: '#0D9488',
    glow: '#DC2626',
    days: '#7F1D1D',
};

/** JOYFUL Brand Book categories — initial production run */
export const CATEGORIES: Category[] = [
    { id: 'face-care', name: 'Face Care', slug: 'face-care', status: 'active', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=400', bgColor: '#f5f3ff', borderColor: '#7C3AED' },
    { id: 'hair-care', name: 'Hair Care', slug: 'hair-care', status: 'active', image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=400', bgColor: '#fef3c7', borderColor: '#D97706' },
    { id: 'body-skin-care', name: 'Body & Skin Care', slug: 'body-skin-care', status: 'active', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400', bgColor: '#ecfdf5', borderColor: '#0D9488' },
    { id: 'shower-bath', name: 'Shower & Bath', slug: 'shower-bath', status: 'active', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400', bgColor: '#e0f2fe', borderColor: '#0EA5E9' },
    { id: 'baby-care', name: 'Baby Care', slug: 'baby-care', status: 'active', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d676b?auto=format&fit=crop&q=80&w=400', bgColor: '#dbeafe', borderColor: '#0EA5E9' },
    { id: 'specialty', name: 'Specialty', slug: 'specialty', status: 'active', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400', bgColor: '#fce7f3', borderColor: '#DB2777' },
];

export const PRODUCTS: Product[] = [
    {
        id: 'p1',
        title: '99% Pure Water Unscented Baby Wipes Combo',
        subtitle: 'No.1 Choice of Dermatologists',
        mrp: 120.00, price: 84.00, discount: '-30%',
        rating: 4.7, reviews_count: 712, suitability: '0+ months',
        category_id: 'cat-1', type: 'Wipes',
        is_active: true, is_best_seller: true,
        description: 'JOYFUL® care for little ones. Gentle, trusted products where joy meets care.',
        images: ['https://images.unsplash.com/photo-1584043720379-b56cd9199c94?auto=format&fit=crop&q=80&w=800'],
        features: ['99% Pure Water', 'Plant-Based Fabric'],
        ingredients: ['Purified Water', 'Aloe Vera'],
        how_to_use: ['Peel back label', 'Wipe', 'Reseal']
    },
    {
        id: 'p2',
        title: 'Premium Newborn Baby Gift Box',
        subtitle: 'Premium Gift Box for Baby',
        mrp: 180.00, price: 125.00, discount: '-30%',
        rating: 4.8, reviews_count: 8, suitability: 'Newborns',
        category_id: 'cat-4', type: 'Combos',
        is_active: true, is_best_seller: true,
        description: 'A perfect blessings from nature box for newborns.',
        images: ['https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800'],
        features: ['Gift Ready'],
        ingredients: ['Natural Extracts'],
        how_to_use: ['Unbox']
    }
];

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
    shopNow: ['Face Care', 'Hair Care', 'Body & Skin Care', 'Shower & Bath'],
    categories: ['Face Care', 'Hair Care', 'Body & Skin Care', 'Baby Care', 'Specialty'],
    usefulLinks: ['About JOYFUL', 'Contact Us', 'Our UAE Story', 'Terms & Conditions']
};

export const CONCERNS = [
    { title: 'Baby Rashes', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400', bgColor: '#e8f5e9' },
    { title: 'Mosquito Bites', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=400', bgColor: '#e3f2fd' },
    { title: 'Nasal & Colic', image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=400', bgColor: '#f1f8e9' },
    { title: 'Dry Skin', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=400', bgColor: '#fff8e1' },
    { title: 'Baby Hygiene', image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=400', bgColor: '#e0f2f1' },
    { title: 'Sun Protection', image: 'https://images.unsplash.com/photo-1584043720379-b56cd9199c94?auto=format&fit=crop&q=80&w=400', bgColor: '#fce4ec' },
];

export const TESTIMONIALS = [
    { id: 't1', author: 'Perumal V', rating: 5, title: 'Works great', content: "This is really a lifesaver product for parents for mosquito bites and it's starting to work the moment you apply it. I will recommend this one.", image: 'https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=600', bgColor: '#d1e7dd', primary: false },
    { id: 't2', author: 'Preet Kaur', rating: 5, title: 'Good for babies soft skin', content: "I have order this wipes after many reviews as it claims water wipes, fragrance free, we have to go through much as we use it for our babies, good for babies, softness and value for money.", image: '/assets/wipes.webp', bgColor: '#d1e7dd', primary: true },
    { id: 't3', author: 'Deepshikha tiwari', rating: 5, title: 'Very nice lotion for babies!!!!', content: "It's one of the best. Have been using it for a while for my baby. It doesn't have any harmful ingredients and it provides the necessary hydration and makes skin soft.", image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=600', bgColor: '#d1e7dd', primary: false },
];
