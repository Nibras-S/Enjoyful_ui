import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Product } from '@/types';

interface Props {
    onHomeClick: () => void;
    onCategoryClick: (categoryId: string, resetSearch?: boolean) => void;
    searchQuery: string;
    onSearch: (query: string) => void;
    filteredProducts: Product[];
    onProductClick: (product: Product) => void;
}

const Header: React.FC<Props> = ({ 
    onHomeClick, 
    onCategoryClick, 
    searchQuery, 
    onSearch,
    filteredProducts,
    onProductClick
}) => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchVisible, setIsSearchVisible] = useState(false);

    const handleSearchChange = (val: string) => {
        onSearch(val);
    };

    const handleSearchClose = () => {
        onSearch('');
        setIsSearchVisible(false);
    };

    const handleProductSelect = (product: Product) => {
        onProductClick(product);
        setIsSearchVisible(false);
    };

    const handleMobileNav = (id: string) => {
        onCategoryClick(id);
        setIsMenuOpen(false);
    };

    return (
        <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-[100]">
            {/* Announcement Bar */}
            <div className="bg-[#006d3e] text-white text-xs sm:text-sm py-2.5 px-4 text-center font-bold tracking-widest uppercase">
                UAE Showcase Only • Informational Catalog
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
                <div className="flex lg:hidden">
                    <button onClick={() => setIsMenuOpen(true)} className="p-2 text-gray-800 hover:text-[#006d3e]" aria-label="Open Menu">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </div>

                <div className="flex-shrink-0 cursor-pointer lg:mr-8" onClick={onHomeClick}>
                    <span className="text-xl font-black text-[#006d3e] tracking-tighter uppercase italic">Enjoyful Life</span>
                </div>
                
                <nav className="hidden lg:flex items-center space-x-10 text-[15px] font-black uppercase tracking-[0.1em] text-gray-800">
                    <button onClick={() => onCategoryClick('baby')} className="hover:text-[#006d3e] transition-colors">Baby</button>
                    <button onClick={() => onCategoryClick('kids')} className="hover:text-[#006d3e] transition-colors">Kids</button>
                    <button onClick={() => onCategoryClick('new-arrivals')} className="hover:text-[#006d3e] transition-colors">New Arrivals</button>
                    <button onClick={() => onCategoryClick('gifts')} className="hover:text-[#006d3e] transition-colors">Premium Gifts</button>
                </nav>

                <div className="flex items-center space-x-4 flex-grow justify-end relative">
                    {isSearchVisible ? (
                        <>
                            <div className="flex items-center bg-green-50 rounded-xl border border-green-100 px-4 py-1.5 w-full max-w-md animate-fadeIn z-[110]">
                                <svg className="w-4 h-4 text-[#006d3e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                <input
                                    autoFocus
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => handleSearchChange(e.target.value)}
                                    placeholder="Search products..."
                                    className="bg-transparent border-none outline-none px-3 py-1 text-[13px] font-bold text-gray-800 placeholder-gray-400 w-full"
                                />
                                <button onClick={handleSearchClose} className="p-1 text-gray-400 hover:text-gray-600">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            {searchQuery.length > 0 && (
                                <div className="absolute top-full mt-2 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-[120] animate-fadeIn">
                                    <div className="flex flex-col md:flex-row p-6 gap-8">
                                        {/* Suggestions Section */}
                                        <div className="flex-1 space-y-4">
                                            <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100 pb-2">Suggestions</h4>
                                            <div className="space-y-3">
                                                {filteredProducts.slice(0, 3).map((p) => {
                                                    const title = p.title.toLowerCase();
                                                    const query = searchQuery.toLowerCase();
                                                    const index = title.indexOf(query);
                                                    
                                                    return (
                                                        <button 
                                                            key={`sug-${p.id}`}
                                                            onClick={() => handleProductSelect(p)}
                                                            className="block w-full text-left text-xs text-gray-700 hover:text-[#006d3e] transition-colors"
                                                        >
                                                            {index !== -1 ? (
                                                                <>
                                                                    {p.title.substring(0, index + query.length)}
                                                                    <span className="font-black">
                                                                        {p.title.substring(index + query.length, index + query.length + 5)}...
                                                                    </span>
                                                                </>
                                                            ) : p.title}
                                                        </button>
                                                    );
                                                })}
                                                {filteredProducts.length === 0 && (
                                                    <p className="text-[10px] text-gray-400 italic">No suggestions found</p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Products Section */}
                                        <div className="flex-[2] space-y-4 border-l border-gray-50 pl-8">
                                            <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100 pb-2">Products</h4>
                                            <div className="space-y-4">
                                                {filteredProducts.slice(0, 3).map((p) => (
                                                    <div 
                                                        key={`prod-${p.id}`}
                                                        onClick={() => handleProductSelect(p)}
                                                        className="flex items-center space-x-4 cursor-pointer group"
                                                    >
                                                        <div className="w-12 h-12 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                                                            <img src={p.images[0]} className="w-full h-full object-contain p-1" alt={p.title} />
                                                        </div>
                                                        <div className="flex-grow">
                                                            <h5 className="text-[11px] font-bold text-gray-800 group-hover:text-[#006d3e] transition-colors line-clamp-1">{p.title}</h5>
                                                            <p className="text-[9px] text-gray-400 font-medium uppercase tracking-tighter">{p.subtitle}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                                {filteredProducts.length === 0 && (
                                                    <p className="text-[10px] text-gray-400 italic">No products found</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => {
                                            onCategoryClick('all', false);
                                            setIsSearchVisible(false);
                                        }}
                                        className="w-full bg-gray-50 py-4 px-6 flex items-center justify-between group hover:bg-green-50 transition-colors border-t border-gray-100"
                                    >
                                        <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest group-hover:text-[#006d3e]">Search for "{searchQuery}"</span>
                                        <svg className="w-4 h-4 text-gray-400 group-hover:text-[#006d3e] transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <button 
                            onClick={() => setIsSearchVisible(true)}
                            className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#006d3e] bg-green-50 px-4 py-2.5 rounded-xl border border-green-100 hover:bg-green-100 transition-all"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            <span className="hidden sm:inline">Search Catalog</span>
                        </button>
                    )}
                </div>
            </div>

            {isMenuOpen && (
                <div className="fixed inset-0 z-[200] lg:hidden">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
                    <div className="absolute top-0 left-0 bottom-0 w-[80%] max-w-[320px] bg-white shadow-2xl flex flex-col animate-fadeInLeft">
                        <div className="p-6 flex items-center justify-between border-b border-gray-100">
                            <span className="text-lg font-black text-[#006d3e] tracking-tighter uppercase italic">Enjoyful Life</span>
                            <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gray-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <nav className="flex-grow py-8 px-6 space-y-8 flex flex-col">
                            <button onClick={() => handleMobileNav('baby')} className="text-left text-xs font-black uppercase tracking-[0.2em] text-gray-800">Baby Range</button>
                            <button onClick={() => handleMobileNav('kids')} className="text-left text-xs font-black uppercase tracking-[0.2em] text-gray-800">Kids Care</button>
                            <button onClick={() => handleMobileNav('new-arrivals')} className="text-left text-xs font-black uppercase tracking-[0.2em] text-gray-800">New Arrivals</button>
                            <button onClick={() => handleMobileNav('gifts')} className="text-left text-xs font-black uppercase tracking-[0.2em] text-gray-800">Premium Gifts</button>
                        </nav>
                    </div>
                </div>
            )}
            <style>{`
        @keyframes fadeInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-fadeInLeft { animation: fadeInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
        </header>
    );
};

export default Header;
