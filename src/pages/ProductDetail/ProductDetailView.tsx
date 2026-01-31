import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductGallery from '@/components/features/ProductGallery';
import ProductInfo from '@/components/features/ProductInfo';
import ProductCard from '@/components/common/ProductCard';
import Testimonials from '@/components/features/Testimonials';
import Partners from '@/components/features/Partners';
import { Product } from '@/types';
import { PARTNER_LOGOS } from '@/data/constants';

interface Props {
    allProducts: Product[];
    onHomeClick: () => void;
    onProductClick: (product: Product) => void;
}

const ProductDetailView: React.FC<Props> = ({ allProducts, onHomeClick, onProductClick }) => {
    const { id } = useParams<{ id: string }>();
    const product = allProducts.find(p => p.id === id);
    const [activeTab, setActiveTab] = useState<'description' | 'features' | 'ingredients' | 'how-to-use'>('description');

    if (!product) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-gray-500 font-bold uppercase tracking-widest">Product Not Found</p>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn">
            <nav className="flex items-center space-x-3 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-12">
                <button onClick={onHomeClick} className="hover:text-[#006d3e]">Home</button>
                <span className="text-gray-300">/</span>
                <span className="text-[#006d3e] font-bold">{product.title}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-16 items-start">
                <div className="lg:col-span-7 lg:sticky lg:top-32">
                    <ProductGallery images={product.images} discount={product.discount} />
                </div>
                <div className="lg:col-span-5 space-y-12">
                    <ProductInfo product={product} />
                    <div className="pt-8 border-t border-gray-100">
                        <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Available on Retailers</h4>
                        <div className="grid grid-cols-1 gap-3">
                            {PARTNER_LOGOS.map((partner) => (
                                <button key={partner.name} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#006d3e] group transition-all">
                                    <img src={partner.url} alt={partner.name} className="h-6 grayscale group-hover:grayscale-0 transition-all" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">View Online</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs and More Content... */}
            <section className="mb-16 pt-16 border-t border-gray-50">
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
