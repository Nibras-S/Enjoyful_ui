
export interface Category {
    id: string;
    name: string;
    slug: string;
    status: 'active' | 'inactive';
    image?: string;
    bgColor?: string;
    borderColor?: string;
    created_at?: string;
}

export interface Product {
    id: string;
    title: string;
    subtitle: string;
    mrp: number;
    price: number;
    discount: string;
    rating: number;
    reviews_count: number;
    suitability: string;
    description: string;
    images: string[]; // These represent Cloudinary URLs
    features: string[];
    ingredients: string[];
    how_to_use: string[];
    category_id: string; // Foreign key reference to Category
    type?: string;
    is_active: boolean;
    is_best_seller: boolean;
    is_new_arrival?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Review {
    id: string;
    author: string;
    rating: number;
    date: string;
    content: string;
}
