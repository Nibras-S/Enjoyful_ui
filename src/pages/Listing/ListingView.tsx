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
        if (category === 'all') return 'All Products';
        return categories.find(c => c.id === category)?.name || 'Catalog';
    }, [category, categories]);

    const categorySlug = useMemo(() => categories.find(c => c.id === category)?.slug ?? '', [category, categories]);

    const filteredProducts = useMemo(() => {
        if (category === 'all') return products.filter(p => p.is_active);
        return products.filter(p => p.category_id === category && p.is_active);
    }, [category, products]);

    const getBannerImage = () => {
        if (categorySlug.includes('baby')) return 'https://images.unsplash.com/photo-1587654780291-39c9404d676b?auto=format&fit=crop&q=80&w=1600';
        if (categorySlug.includes('face') || categorySlug.includes('hair')) return 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1600';
        return 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1600';
    };

    return (
        <div className="animate-fadeIn pb-20">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                <button type="button" onClick={onHomeClick} className="hover:text-[#7C3AED] transition-colors">Home</button>
                <span>/</span>
                <span className="text-[#7C3AED] font-bold">{categoryTitle}</span>
            </nav>
            <section className="w-full relative aspect-[21/9] lg:aspect-[21/5] overflow-hidden">
                <img src={getBannerImage()} className="w-full h-full object-cover" alt={categoryTitle} />
            </section>

            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="flex flex-col lg:flex-row gap-10">
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="mb-6">
                            <h3 className="text-[22px] font-black text-[#7C3AED] mb-4">Filter:</h3>
                            <div className="w-full h-[1px] bg-gray-200"></div>
                        </div>
                        <div className="border-b border-gray-100">
                            <button onClick={() => setIsFilterOpen(!isFilterOpen)} className="w-full flex items-center justify-between py-4">
                                <span className="text-[15px] font-bold text-gray-800">Categories</span>
                                <svg className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
                            </button>
                            {isFilterOpen && (
                                <div className="pb-6 space-y-2">
                                    <button onClick={() => onCategoryChange('all')} className={`block text-sm font-medium w-full text-left ${category === 'all' ? 'text-[#7C3AED] font-bold' : 'text-gray-500 hover:text-gray-700'}`}>
                                        All Products
                                    </button>
                                    {categories.filter(c => c.status === 'active').map(c => (
                                        <button key={c.id} onClick={() => onCategoryChange(c.id)} className={`block text-sm font-medium w-full text-left ${category === c.id ? 'text-[#7C3AED] font-bold' : 'text-gray-500 hover:text-gray-700'}`}>
                                            {c.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </aside>

                    <div className="flex-1">
                        {filteredProducts.length === 0 ? (
                            <div className="py-24 text-center">
                                <p className="text-gray-500 font-medium text-sm mb-2">No products in this category yet.</p>
                                <button type="button" onClick={onHomeClick} className="text-[#7C3AED] font-bold text-xs uppercase tracking-widest hover:underline">
                                    Back to Home
                                </button>
                            </div>
                        ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} onClick={onProductClick} />
                            ))}
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingView;
