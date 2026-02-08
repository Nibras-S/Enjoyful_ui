import React from 'react';
import { Product } from '@/types';
import { getUploadsBaseUrl } from '@/utils/api';

function imageSrc(url: string): string {
    if (!url) return '/assets/wipes.webp';
    return url.startsWith('/') ? getUploadsBaseUrl() + url : url;
}

interface Props {
    product: Product;
    onClick: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onClick }) => {
    const imgs = product.images?.length ? product.images : ['/assets/wipes.webp'];
    const mainImg = imageSrc(imgs[0]);
    const hoverImg = imgs[1] ? imageSrc(imgs[1]) : '/assets/wipes-2.webp';
    const rating = Number(product.rating) || 0;
    const reviewsCount = product.reviews_count ?? 0;
    const hasDiscount = Boolean(product.discount?.trim());
    return (
        <div
            role="button"
            tabIndex={0}
            className="group bg-white rounded-2xl transition-all duration-300 flex flex-col cursor-pointer h-full border border-transparent hover:border-gray-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2"
            onClick={() => onClick(product)}
            onKeyDown={(e) => e.key === 'Enter' && onClick(product)}
        >
            {/* 1. Image Area with Hover Swap */}
            <div className="relative aspect-square bg-[#f8f8f8] rounded-2xl overflow-hidden mb-4">
                {/* Main Image */}
                <img
                    src={mainImg}
                    className="absolute inset-0 w-full h-full object-contain p-4 transition-opacity duration-500 group-hover:opacity-0"
                    alt={product.title}
                />
                {/* Hover Image (2nd image) */}
                <img
                    src={hoverImg}
                    className="absolute inset-0 w-full h-full object-contain p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    alt=""
                />
                {hasDiscount && (
                    <div className="absolute top-0 left-0 bg-[#d91e18] text-white text-[9px] font-black px-2.5 py-1 uppercase tracking-wider rounded-br-lg shadow-sm z-10">
                        {product.discount}
                    </div>
                )}
            </div>

            {/* 2. Content Area - Line by Line */}
            <div className="flex flex-col space-y-2 px-1">
                {/* Subtitle / Tag */}
                {product.subtitle?.trim() && (
                <p className="text-[10px] font-black text-[#7C3AED] uppercase tracking-wider leading-none truncate">
                    {product.subtitle}
                </p>
                )}

                {/* Title */}
                <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug min-h-[2.5rem]">
                    {product.title}
                </h3>

                {/* Ratings & Stars */}
                <div className="space-y-1">
                    <div className="flex items-center space-x-1 text-[#facc15]">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-current' : 'fill-gray-200'}`} viewBox="0 0 20 20" aria-hidden>
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                        {rating} | {reviewsCount} Reviews
                    </div>
                </div>

                {/* Price Area */}
                <div className="pt-1">
                    <div className="flex items-baseline space-x-2">
                        <span className="text-base font-black text-[#1a1a1a]">AED {product.price.toFixed(2)}</span>
                        <span className="text-[11px] text-gray-400 line-through">AED {product.mrp.toFixed(2)}</span>
                    </div>
                </div>

                {/* Action Button - Line by Line (Full Width) */}
                <div className="pt-2">
                    <button type="button" className="w-full bg-[#7C3AED] text-white text-[10px] font-black py-3 rounded-xl uppercase tracking-widest pointer-events-none" tabIndex={-1} aria-hidden>
                        View Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
