import React from 'react';
import Header from './Header';
import Footer from './Footer';
import TrustBadges from '@/components/features/TrustBadges';

import { Product } from '@/types';

interface Props {
    children: React.ReactNode;
    onHomeClick: () => void;
    onCategoryClick: (id: string, resetSearch?: boolean) => void;
    onAdminClick: () => void;
    searchQuery: string;
    onSearch: (query: string) => void;
    filteredProducts: Product[];
    onProductClick: (product: Product) => void;
}

const PublicLayout: React.FC<Props> = ({ 
    children, 
    onHomeClick, 
    onCategoryClick, 
    onAdminClick,
    searchQuery,
    onSearch,
    filteredProducts,
    onProductClick
}) => {
    return (
        <div className="min-h-screen bg-white font-['Inter'] flex flex-col overflow-x-hidden">
            <Header 
                onHomeClick={onHomeClick} 
                onCategoryClick={onCategoryClick} 
                searchQuery={searchQuery}
                onSearch={onSearch}
                filteredProducts={filteredProducts}
                onProductClick={onProductClick}
            />

            <div className="flex-grow">
                {children}
            </div>

            <TrustBadges />
            <Footer onAdminClick={onAdminClick} />

            {/* Public Floating Elements */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
                <button className="w-14 h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform shadow-green-500/20">
                    <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.8 69.4 27.2 106.2 27.2 122.4 0 222-99.6 222-222 0-59.3-23-115.1-65-157.1zM223.9 445.3c-33.1 0-65.6-8.9-93.9-25.7l-6.7-4-69.8 18.3 18.7-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.5-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.2-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.5-11.3 2.5-2.5 5.6-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.6-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" /></svg>
                </button>
                <button className="w-10 h-10 bg-[#006d3e] text-white rounded-lg flex items-center justify-center shadow-lg hover:scale-110 transition-transform" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
                </button>
            </div>
        </div>
    );
};

export default PublicLayout;
