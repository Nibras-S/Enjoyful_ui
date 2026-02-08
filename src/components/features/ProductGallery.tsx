import React, { useState } from 'react';
import { getUploadsBaseUrl } from '@/utils/api';

interface Props {
    images: string[];
    discount: string;
}

const FALLBACK_IMAGES = ['/assets/wipes.webp', '/assets/wipes-2.webp', '/assets/wipes-3.webp'];

function imageSrc(url: string): string {
    if (!url) return FALLBACK_IMAGES[0];
    return url.startsWith('/') ? getUploadsBaseUrl() + url : url;
}

const ProductGallery: React.FC<Props> = ({ images, discount }) => {
    const [activeIdx, setActiveIdx] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const galleryImages = images?.length ? images.map(imageSrc) : FALLBACK_IMAGES;

    return (
        <div className="flex flex-col space-y-6">
            {/* Main Feature Image with Zoom */}
            <div
                className="relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 aspect-square cursor-zoom-in group shadow-sm"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
            >
                <img
                    src={galleryImages[activeIdx]}
                    alt="Product"
                    className={`w-full h-full object-contain transition-all duration-700 ease-out ${isZoomed ? 'scale-125 translate-y-4' : 'scale-100'
                        }`}
                />

                {/* Badge Overlay */}
                <div className="absolute top-6 left-6 flex flex-col space-y-2">
                    {discount?.trim() && (
                        <div className="bg-[#ff4d4d] text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                            {discount}
                        </div>
                    )}
                    <div className="bg-white/80 backdrop-blur-md text-[#7C3AED] text-[8px] font-black px-3 py-1 rounded-full border border-violet-100 uppercase tracking-widest shadow-sm">
                        Verified Product
                    </div>
                </div>

                {/* Zoom Indicator */}
                {!isZoomed && (
                    <div className="absolute bottom-6 right-6 p-3 bg-white/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                    </div>
                )}
            </div>

            {/* Thumbnails */}
            <div className="flex items-center justify-center space-x-4 overflow-x-auto py-2 scrollbar-hide px-2">
                {galleryImages.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveIdx(idx)}
                        className={`w-24 h-24 rounded-3xl border-2 overflow-hidden flex-shrink-0 transition-all duration-300 transform ${activeIdx === idx
                            ? 'border-[#7C3AED] scale-105 shadow-md'
                            : 'border-transparent opacity-50 hover:opacity-100 grayscale hover:grayscale-0'
                            }`}
                    >
                        <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductGallery;
