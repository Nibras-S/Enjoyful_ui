import React from 'react';
import ProductCard from '@/components/common/ProductCard';
import Testimonials from '@/components/features/Testimonials';
import Partners from '@/components/features/Partners';
import { Product, Category } from '@/types';
import { CONCERNS } from '@/data/constants';

interface Props {
    products: Product[];
    categories: Category[];
    bestsellerProducts: Product[];
    onProductClick: (product: Product) => void;
}

const HomeView: React.FC<Props> = ({ products, categories, bestsellerProducts, onProductClick }) => {
    const newArrivals = products.filter(p => p.is_new_arrival && p.is_active);

    return (
        <main className="animate-fadeIn">
            {/* HERO SECTION */}
            <section className="relative w-full overflow-hidden bg-[#eaf6ef]">
                <div className="max-w-7xl mx-auto px-6 pt-12 lg:pt-20 pb-16 lg:pb-24 flex flex-col lg:flex-row items-center justify-between">
                    <div className="max-w-xl z-10 space-y-4 lg:space-y-6 text-center lg:text-left">
                        <span className="text-[#006d3e] font-bold text-[10px] lg:text-sm uppercase tracking-[0.3em] block">Dubai • Abu Dhabi • Sharjah</span>
                        <h2 className="text-3xl sm:text-5xl lg:text-7xl xl:text-8xl font-black text-gray-900 leading-[1.1] tracking-tighter">
                            The Purest <br className="hidden lg:block" />
                            <span className="text-[#006d3e]">Baby Care</span>
                        </h2>
                        <p className="text-gray-600 font-medium text-base lg:text-2xl leading-relaxed max-w-lg mx-auto lg:mx-0">
                            Experience India's first 99% pure water wipes, now available for showcase in the United Arab Emirates.
                        </p>
                        <div className="pt-4 lg:pt-8">
                            <button className="bg-[#006d3e] text-white px-8 lg:px-14 py-4 lg:py-6 rounded-full font-bold text-[10px] lg:text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-all">
                                Explore The Catalog
                            </button>
                        </div>
                    </div>
                    <div className="mt-12 lg:mt-0 relative hidden lg:block select-none pointer-events-none">
                        <div className="absolute inset-0 bg-green-200/50 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                        <div className="w-48 lg:w-[450px] opacity-10 flex items-center justify-center">
                            <span className="text-6xl lg:text-9xl font-black text-[#006d3e] tracking-tighter uppercase italic">Enjoyful Life</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CATEGORY SECTION */}
            <section className="max-w-7xl mx-auto py-12 lg:py-16 px-6">
                <div className="flex flex-col items-center mb-10 lg:mb-14">
                    <h2 className="text-3xl lg:text-4xl font-black text-[#006d3e] tracking-tight italic">Shop by Category</h2>
                </div>

                {/* Categories - Single row on desktop */}
                <div className="grid grid-cols-3 lg:flex lg:justify-center gap-3 lg:gap-4">
                    {categories.map(cat => (
                        <div
                            key={cat.id}
                            className="group cursor-pointer flex flex-col items-center"
                        >
                            <div
                                className="w-full lg:w-36 aspect-[3/4] rounded-2xl lg:rounded-3xl overflow-hidden transition-transform duration-500 hover:-translate-y-2 hover:shadow-xl"
                                style={{ backgroundColor: (cat as any).bgColor }}
                            >
                                <img
                                    src={cat.image}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    alt={cat.name}
                                />
                            </div>
                            <span className="mt-3 text-[11px] lg:text-sm font-bold text-gray-700 text-center">
                                {cat.name}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* BESTSELLERS SECTION */}
            <section className="bg-white py-12 lg:py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-8 lg:mb-12">
                        <div className="space-y-1 lg:space-y-2">
                            <h2 className="text-2xl lg:text-4xl font-black text-[#006d3e] tracking-tight italic">Our Bestsellers</h2>
                            <p className="text-gray-500 text-[10px] lg:text-sm max-w-2xl leading-relaxed font-medium">
                                Shop top-selling Enjoyful Life baby care essentials. Trusted by families, our bestsellers provide natural, gentle care.
                            </p>
                        </div>
                        <button className="flex-shrink-0 px-4 py-2 border border-[#006d3e] text-[#006d3e] rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-green-50 transition-all">
                            View All
                        </button>
                    </div>

                    <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 lg:gap-6 pb-8 lg:pb-0 scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
                        {bestsellerProducts.map(product => (
                            <div key={product.id} className="flex-shrink-0 w-[165px] lg:w-full h-full">
                                <ProductCard product={product} onClick={onProductClick} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEW ARRIVALS SECTION */}
            <section className="bg-[#fafafa] py-12 lg:py-16 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-8 lg:mb-12">
                        <div className="space-y-1 lg:space-y-2">
                            <h2 className="text-2xl lg:text-4xl font-black text-[#006d3e] tracking-tight italic">New Arrivals</h2>
                            <p className="text-gray-500 text-[10px] lg:text-sm max-w-2xl leading-relaxed font-medium">
                                Discover our latest additions to the Enjoyful Life collection. Fresh products, same trusted quality.
                            </p>
                        </div>
                        <button className="flex-shrink-0 px-4 py-2 border border-[#006d3e] text-[#006d3e] rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-green-50 transition-all">
                            View All
                        </button>
                    </div>

                    <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 lg:gap-6 pb-8 lg:pb-0 scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
                        {newArrivals.map(product => (
                            <div key={product.id} className="flex-shrink-0 w-[165px] lg:w-full h-full">
                                <ProductCard product={product} onClick={onProductClick} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONCERN SECTION */}
            <section className="bg-white py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col items-center mb-10 lg:mb-16 text-center">
                        <h2 className="text-3xl lg:text-4xl font-black text-[#006d3e] tracking-tight italic">Shop By Concern</h2>
                    </div>

                    {/* Desktop: Single row with arrows */}
                    <div className="relative">
                        {/* Left Arrow */}
                        <button className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:border-[#006d3e] hover:text-[#006d3e] transition-all z-10">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                        </button>

                        {/* Right Arrow */}
                        <button className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:border-[#006d3e] hover:text-[#006d3e] transition-all z-10">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </button>

                        {/* Grid: 3 cols on mobile, 5 cols on desktop (single row) */}
                        <div className="grid grid-cols-3 lg:flex lg:justify-center gap-6 lg:gap-12">
                            {CONCERNS.slice(0, 5).map((concern, idx) => (
                                <div key={idx} className="flex flex-col items-center cursor-pointer group">
                                    {/* Circular Image */}
                                    <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden border-4 border-gray-100 shadow-md mb-3 lg:mb-4 group-hover:border-[#006d3e]/30 transition-all group-hover:scale-105">
                                        <img
                                            src={concern.image}
                                            className="w-full h-full object-cover"
                                            alt={concern.title}
                                        />
                                    </div>
                                    {/* Label with colored background */}
                                    <div
                                        className="px-4 lg:px-6 py-2 lg:py-2.5 rounded-full"
                                        style={{ backgroundColor: (concern as any).bgColor || '#f0f9f4' }}
                                    >
                                        <span className="text-[10px] lg:text-sm font-bold text-gray-700 whitespace-nowrap">
                                            {concern.title}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials />
            <Partners />
        </main>
    );
};

export default HomeView;
