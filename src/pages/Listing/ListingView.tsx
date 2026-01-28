import React, { useState, useMemo } from 'react';
import ProductCard from '@/components/common/ProductCard';
import { Product, Category } from '@/types';

interface Props {
    products: Product[];
    category: string;
    categories: Category[];
    onProductClick: (product: Product) => void;
    onCategoryChange: (categoryId: string) => void;
    onHomeClick: () => void;
}

const ListingView: React.FC<Props> = ({ products, category, categories, onProductClick, onCategoryChange, onHomeClick }) => {
    const [isFilterOpen, setIsFilterOpen] = useState(true);

    const categoryTitle = useMemo(() => {
        return categories.find(c => c.id === category)?.name || 'New Arrivals';
    }, [category, categories]);

    const filteredProducts = useMemo(() => {
        if (category === 'all' || category === 'new-arrivals') return products;
        return products.filter(p => p.category_id === category);
    }, [category, products]);

    const getBannerImage = () => {
        if (category === 'kids') return 'https://mothersparsh.com/cdn/shop/files/Kids_collection_banner_desktop_1.jpg?v=1715603833';
        return 'https://mothersparsh.com/cdn/shop/files/Baby_collection_banner_desktop_1.jpg?v=1715603833';
    };

    return (
        <div className="animate-fadeIn pb-20">
            <section className="w-full relative aspect-[21/9] lg:aspect-[21/5] overflow-hidden">
                <img src={getBannerImage()} className="w-full h-full object-cover" alt={categoryTitle} />
            </section>

            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex flex-col lg:flex-row gap-10">
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="mb-6">
                            <h3 className="text-[22px] font-black text-[#006d3e] mb-4">Filter:</h3>
                            <div className="w-full h-[1px] bg-gray-200"></div>
                        </div>
                        <div className="border-b border-gray-100">
                            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="w-full flex items-center justify-between py-4">
                                <span className="text-[15px] font-bold text-gray-800">Categories</span>
                                <svg className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
                            </button>
                            {isFilterOpen && (
                                <div className="pb-6 space-y-2">
                                    {categories.map(c => (
                                        <button key={c.id} onClick={() => onCategoryChange(c.id)} className={`block text-sm font-medium ${category === c.id ? 'text-[#006d3e]' : 'text-gray-500 hover:text-gray-700'}`}>
                                            {c.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </aside>

                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} onClick={onProductClick} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingView;
