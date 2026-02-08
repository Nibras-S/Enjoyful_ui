import React, { useState } from 'react';
import ProductGallery from '@/components/features/ProductGallery';
import ProductInfo from '@/components/features/ProductInfo';
import ProductCard from '@/components/common/ProductCard';
import Testimonials from '@/components/features/Testimonials';
import Partners from '@/components/features/Partners';
import { Product } from '@/types';
import { PARTNER_LOGOS } from '@/data/constants';

interface Props {
    product: Product;
    allProducts: Product[];
    onHomeClick: () => void;
    onProductClick: (product: Product) => void;
}

const ProductDetailView: React.FC<Props> = ({ product, allProducts, onHomeClick, onProductClick }) => {
    const [activeTab, setActiveTab] = useState<'description' | 'features' | 'ingredients' | 'how-to-use'>('description');

    return (
        <main className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">
            <nav className="flex items-center space-x-3 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-12">
                <button onClick={onHomeClick} className="hover:text-[#7C3AED]">Home</button>
                <span className="text-gray-300">/</span>
                <span className="text-[#7C3AED] font-bold">{product.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24 items-start">
                <div className="lg:col-span-7 lg:sticky lg:top-32">
                    <ProductGallery images={product.images} discount={product.discount} />
                </div>
                <div className="lg:col-span-5 space-y-12">
                    <ProductInfo product={product} />

                    <div className="pt-8 border-t border-gray-100">
                        <div className="flex space-x-6 mb-8 border-b border-gray-50 overflow-x-auto scrollbar-hide">
                            {['description', 'features', 'ingredients', 'how-to-use'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab as any)}
                                    className={`pb-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative ${
                                        activeTab === tab ? 'text-[#7C3AED]' : 'text-gray-300'
                                    }`}
                                >
                                    {tab.replace('-', ' ')}
                                    {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#7C3AED]"></div>}
                                </button>
                            ))}
                        </div>

                        <div className="min-h-[200px] animate-fadeIn">
                            {activeTab === 'description' && (
                                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                    {product.description || 'No description available for this product.'}
                                </p>
                            )}
                            {activeTab === 'features' && (
                                <ul className="space-y-3">
                                    {product.features?.length ? product.features.map((f, i) => (
                                        <li key={i} className="flex items-start space-x-3 text-sm text-gray-600 font-medium">
                                            <span className="text-[#7C3AED]">▸</span>
                                            <span>{f}</span>
                                        </li>
                                    )) : <li className="text-gray-500 text-sm">No features listed.</li>}
                                </ul>
                            )}
                            {activeTab === 'ingredients' && (
                                <p className="text-sm text-gray-500 leading-relaxed font-medium">
                                    {product.ingredients?.length ? product.ingredients.join(', ') : 'No ingredients listed.'}
                                </p>
                            )}
                            {activeTab === 'how-to-use' && (
                                <ol className="space-y-4">
                                    {product.how_to_use?.length ? product.how_to_use.map((step, i) => (
                                        <li key={i} className="flex space-x-4 items-center">
                                            <span className="w-6 h-6 rounded-full bg-violet-50 text-[#7C3AED] text-[10px] font-black flex items-center justify-center shrink-0">{i + 1}</span>
                                            <span className="text-sm text-gray-600 font-medium">{step}</span>
                                        </li>
                                    )) : <li className="text-gray-500 text-sm">No instructions available.</li>}
                                </ol>
                            )}
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-100">
                        <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Available on Retailers</h4>
                        <div className="grid grid-cols-1 gap-3">
                            {PARTNER_LOGOS.map((partner) => (
                                <button key={partner.name} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#7C3AED] group transition-all">
                                    <img src={partner.url} alt={partner.name} className="h-6 grayscale group-hover:grayscale-0 transition-all" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">View Online</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs and More Content... */}
            <section className="mb-24 pt-24 border-t border-gray-50">
                <h2 className="text-3xl lg:text-5xl font-black text-gray-900 tracking-tighter italic mb-12">Complete The Care...</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
                    {allProducts.filter(p => p.id !== product.id).slice(0, 4).map(p => (
                        <ProductCard key={p.id} product={p} onClick={onProductClick} />
                    ))}
                </div>
            </section>

            <Testimonials />
            <Partners />
        </main>
    );
};

export default ProductDetailView;
