import React, { useState } from 'react';

interface Props {
    onHomeClick: () => void;
    onCategoryClick: (categoryId: string) => void;
}

const Header: React.FC<Props> = ({ onHomeClick, onCategoryClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleMobileNav = (id: string) => {
        onCategoryClick(id);
        setIsMenuOpen(false);
    };

    return (
        <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-[100]">
            {/* Announcement Bar */}
            <div className="bg-[#006d3e] text-white text-[10px] sm:text-xs py-2 px-4 text-center font-bold tracking-widest uppercase">
                UAE Showcase Only • Informational Catalog
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
                <div className="flex lg:hidden">
                    <button onClick={() => setIsMenuOpen(true)} className="p-2 text-gray-800 hover:text-[#006d3e]" aria-label="Open Menu">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </div>

                <div className="flex-shrink-0 cursor-pointer lg:mr-8" onClick={onHomeClick}>
                    <img src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Logo_400x400.png?v=1614332021" alt="Mother Sparsh" className="h-8 sm:h-12 w-auto" />
                </div>

                <nav className="hidden lg:flex items-center space-x-10 text-[11px] font-black uppercase tracking-[0.15em] text-gray-800">
                    <button onClick={() => onCategoryClick('baby')} className="hover:text-[#006d3e] transition-colors">Baby</button>
                    <button onClick={() => onCategoryClick('kids')} className="hover:text-[#006d3e] transition-colors">Kids</button>
                    <button onClick={() => onCategoryClick('new-arrivals')} className="hover:text-[#006d3e] transition-colors">New Arrivals</button>
                    <button onClick={() => onCategoryClick('gifts')} className="hover:text-[#006d3e] transition-colors">Premium Gifts</button>
                </nav>

                <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#006d3e] bg-green-50 px-4 py-2.5 rounded-xl border border-green-100 hover:bg-green-100 transition-all">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <span className="hidden sm:inline">Search Catalog</span>
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className="fixed inset-0 z-[200] lg:hidden">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
                    <div className="absolute top-0 left-0 bottom-0 w-[80%] max-w-[320px] bg-white shadow-2xl flex flex-col animate-fadeInLeft">
                        <div className="p-6 flex items-center justify-between border-b border-gray-100">
                            <img src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Logo_400x400.png?v=1614332021" alt="Logo" className="h-10 w-auto" />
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
