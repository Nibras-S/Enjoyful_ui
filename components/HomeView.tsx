
import React from 'react';
import ProductCard from './ProductCard';
import Testimonials from './Testimonials';
import Partners from './Partners';
// Fixed: Import Category type to resolve type issues in Props interface
import { Product, Category } from '../types';
// Fixed: Removed CATEGORIES from constants import because it's now passed as a prop from App.tsx
import { CONCERNS } from '../constants';

interface Props {
  products: Product[];
  // Fixed: Added categories to Props to match App.tsx implementation
  categories: Category[];
  bestsellerProducts: Product[];
  onProductClick: (product: Product) => void;
}

// Fixed: Destructured categories from props
const HomeView: React.FC<Props> = ({ products, categories, bestsellerProducts, onProductClick }) => {
  const newArrivals = products.slice(0, 4);

  return (
    <main className="animate-fadeIn">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#eaf6ef]">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24 flex flex-col lg:flex-row items-center justify-between">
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
            <img
              src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Logo_400x400.png?v=1614332021"
              className="w-48 lg:w-[450px] opacity-10 filter grayscale brightness-50"
              alt="Background"
            />
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto py-12 lg:py-24 px-6">
        <div className="flex flex-col items-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-black text-[#006e3d] tracking-tight text-center">Shop by Category</h2>
        </div>

        {/* Categories Grid - Exactly matches reference images */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="group cursor-pointer flex flex-col h-full"
            >
              <div
                className="w-full aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-transform duration-500 hover:-translate-y-1 flex flex-col"
                style={{ borderColor: (cat as any).borderColor + '44' }}
              >
                <div
                  className="flex-grow flex items-center justify-center p-3 lg:p-4 overflow-hidden"
                  style={{ backgroundColor: (cat as any).bgColor }}
                >
                  <img
                    src={cat.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    alt={cat.name}
                  />
                </div>
                <div className="bg-white py-3 lg:py-4 px-2 text-center border-t border-gray-100 mt-auto">
                  <span
                    className="text-[10px] lg:text-[15px] font-black uppercase tracking-tight block"
                    style={{ color: (cat as any).borderColor }}
                  >
                    {cat.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BESTSELLERS SECTION - DYNAMIC */}
      <section className="bg-white py-12 lg:py-20 overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8 lg:mb-12">
            <div className="space-y-1 lg:space-y-2">
              <h2 className="text-2xl lg:text-5xl font-black text-[#006039] tracking-tight">Our Bestsellers</h2>
              <p className="text-gray-500 text-[10px] lg:text-sm max-w-2xl leading-relaxed font-medium">
                Shop top-selling Mother Sparsh baby care essentials. Trusted by moms, our bestsellers provide natural, gentle care for your little one.
              </p>
            </div>
            <button className="flex-shrink-0 px-4 py-2 border border-[#006d3e] text-[#006d3e] rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-green-50 transition-all">
              View All
            </button>
          </div>

          <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 lg:gap-8 pb-8 lg:pb-0 scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0">
            {bestsellerProducts.map(product => (
              <div key={product.id} className="flex-shrink-0 w-[165px] lg:w-full h-full">
                <ProductCard product={product} onClick={onProductClick} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONCERN SECTION */}
      <section className="bg-white py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center mb-12 lg:mb-20 text-center space-y-2 lg:space-y-4">
            <h3 className="text-[10px] font-bold text-[#006d3e] uppercase tracking-[0.3em]">Tailored Solutions</h3>
            <h2 className="text-3xl lg:text-6xl font-black text-gray-900 tracking-tight">Shop by Concern</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {CONCERNS.map((concern, idx) => (
              <div key={idx} className="group relative rounded-[2rem] lg:rounded-[3rem] overflow-hidden aspect-[3/4] cursor-pointer shadow-xl">
                <img src={concern.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={concern.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 lg:p-12">
                  <h4 className="text-white text-3xl lg:text-4xl font-black mb-4 group-hover:translate-x-2 transition-transform tracking-tight">{concern.title}</h4>
                  <div className="w-10 h-1 bg-[#00a35c] mb-4 lg:mb-6 rounded-full group-hover:w-20 transition-all"></div>
                  <span className="text-white text-[9px] font-bold uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    Explore Solutions
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Partners />
    </main>
  );
};

export default HomeView;
