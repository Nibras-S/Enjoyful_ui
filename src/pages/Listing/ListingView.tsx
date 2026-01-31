import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '@/components/common/ProductCard';
import { Product, Category } from '@/types';

interface Props {
    products: Product[];
    categories: Category[];
    onProductClick: (product: Product) => void;
    onCategoryChange: (categoryId: string) => void;
    onHomeClick: () => void;
    searchQuery?: string;
}

const ListingView: React.FC<Props> = ({ 
    products, 
    categories, 
    onProductClick, 
    onCategoryChange, 
    onHomeClick,
    searchQuery = ''
}) => {
    const { id: categoryId } = useParams<{ id: string }>();
    const category = categoryId || 'all';
    const [isFilterOpen, setIsFilterOpen] = useState(true);

    const categoryTitle = useMemo(() => {
        if (searchQuery) return `Search results for "${searchQuery}"`;
        return categories.find(c => c.id === category)?.name || 'New Arrivals';
    }, [category, categories, searchQuery]);

    const filteredProducts = useMemo(() => {
        if (category === 'all' || category === 'new-arrivals') return products;
        return products.filter(p => p.category_id === category);
    }, [category, products]);

    const getBannerImage = () => {
        if (category === 'kids') return 'https://images.unsplash.com/photo-1502086223501-7ea2ecd793f4?auto=format&fit=crop&q=80&w=2000'; // Kids banner
        return 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=2000'; // Baby banner
    };

    return (
        <div className="animate-fadeIn pb-20">
            {!searchQuery && (
                <section className="w-full relative aspect-[21/9] lg:aspect-[21/5] overflow-hidden bg-gray-50">
                    <img 
                        src={getBannerImage()} 
                        className="w-full h-full object-cover" 
                        alt={categoryTitle}
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                </section>
            )}

            <div className={`max-w-7xl mx-auto px-6 ${searchQuery ? 'py-12' : 'py-10'}`}>
                {searchQuery && (
                    <div className="mb-12 text-center">
                        <h1 className="text-3xl lg:text-5xl font-black text-[#006d3e] tracking-tighter mb-6 italic">Search results</h1>
                        <div className="max-w-2xl mx-auto">
                            <div className="relative group">
                                <input 
                                    type="text" 
                                    value={searchQuery}
                                    readOnly
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 px-8 text-xl font-bold text-gray-800 focus:outline-none shadow-inner transition-all group-hover:bg-white group-hover:border-green-100"
                                />
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center space-x-4 text-gray-300">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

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
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} onClick={onProductClick} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                                <svg className="w-12 h-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">No products found matching your search</p>
                                <button onClick={onHomeClick} className="mt-4 text-[#006d3e] text-xs font-black uppercase tracking-widest underline">Back to Home</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingView;
