import React, { useState } from 'react';
import { Product } from '@/types';

interface Props {
    product: Product;
}

const ProductInfo: React.FC<Props> = ({ product }) => {
    const [selectedSize, setSelectedSize] = useState('Combo (72Nx4)');

    const sizes = ['Single (72N)', 'Combo (72Nx2)', 'Combo (72Nx4)', 'Super Saver (72Nx8)'];

    return (
        <div className="flex flex-col space-y-6">
            <div className="space-y-3">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                    {product.title}
                </h1>
                {/* Changed flex-wrap to flex and added overflow/nowrap to ensure "single row" on every device */}
                <div className="flex items-center gap-2 lg:gap-3 overflow-x-auto scrollbar-hide whitespace-nowrap py-1">
                    <p className="bg-violet-50 text-[#7C3AED] font-bold text-[9px] lg:text-[10px] uppercase tracking-wider px-3 lg:px-4 py-1 lg:py-1.5 rounded-full border border-violet-100 flex-shrink-0">
                        {product.subtitle}
                    </p>
                    <div className="flex items-center text-[#facc15] bg-gray-50 px-3 py-1 lg:py-1.5 rounded-full border border-gray-100 shadow-sm flex-shrink-0">
                        <span className="text-xs font-bold text-gray-800 mr-1">{Number(product.rating) || 0}</span>
                        <svg className="w-3 h-3 lg:w-3.5 lg:h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden>
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-[8px] lg:text-[9px] font-bold text-gray-400 ml-1.5 uppercase tracking-widest">({product.reviews_count ?? 0})</span>
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2 lg:gap-4">
                    <span className="text-3xl lg:text-5xl font-black text-[#7C3AED] tracking-tighter">AED {Number(product.price).toFixed(2)}</span>
                    <span className="text-base lg:text-xl text-gray-300 line-through font-medium italic">AED {Number(product.mrp).toFixed(2)}</span>
                    {product.discount?.trim() && (
                        <div className="bg-[#ff4d4d] text-white text-[9px] lg:text-[10px] font-bold px-2.5 lg:px-4 py-1 lg:py-1.5 rounded-lg uppercase tracking-wider">
                            SAVE {product.discount}
                        </div>
                    )}
                </div>
                <p className="text-[8px] lg:text-[9px] text-gray-400 font-bold uppercase tracking-widest">Market Reference Price • inclusive of UAE VAT</p>
            </div>

            {/* Variation Display */}
            <div className="space-y-4">
                <div className="flex items-center space-x-3">
                    <span className="text-[10px] lg:text-[11px] font-bold text-gray-800 uppercase tracking-widest">Format</span>
                    <div className="h-[1px] flex-1 bg-gray-100"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`py-2.5 lg:py-3 px-4 text-[10px] lg:text-[11px] font-bold uppercase tracking-wider rounded-xl border transition-all duration-300 ${selectedSize === size
                                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-md'
                                    : 'border-gray-200 bg-white text-gray-400 hover:border-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* UAE Availability Notice */}
            <div className="bg-violet-50/50 p-4 lg:p-6 rounded-2xl lg:rounded-3xl border border-violet-100 space-y-2 lg:space-y-3">
                <div className="flex items-center space-x-2 text-[#7C3AED]">
                    <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest">UAE Availability</span>
                </div>
                <p className="text-[11px] lg:text-xs text-gray-600 leading-relaxed font-medium">
                    JOYFUL® products are available across the UAE — Dubai, Abu Dhabi, Sharjah and more.
                </p>
            </div>

            {/* Read-only Banner */}
            <div className="bg-gray-900 text-white p-4 lg:p-6 rounded-2xl lg:rounded-3xl shadow-lg relative overflow-hidden">
                <p className="text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.2em] text-center mb-1">Showcase View Only</p>
                <p className="text-[8px] lg:text-[9px] text-gray-400 text-center uppercase tracking-wider leading-relaxed">
                    Transactional features are disabled.
                </p>
            </div>

            {/* Trust Badges - Fixed Grid Scaling */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 lg:pt-8 border-t border-gray-100">
                {[
                    { label: 'Clinically Proven', icon: '🔬' },
                    { label: 'Plant Based', icon: '🌿' },
                    { label: 'Alcohol Free', icon: '💧' },
                    { label: 'No Toxins', icon: '✅' }
                ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center space-y-1 text-center">
                        <div className="text-xl lg:text-2xl">{item.icon}</div>
                        <span className="text-[8px] font-bold uppercase text-gray-400 tracking-wider leading-tight">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductInfo;
