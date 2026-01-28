
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-black text-[#006d3e] text-center mb-16 tracking-tight">
          What Parents in UAE Are Saying
        </h2>

        {/* Changed grid to flex with horizontal scroll on mobile/tablet to ensure "single row" requirement */}
        <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-x-visible gap-8 pb-16 lg:pb-0 scrollbar-hide snap-x snap-mandatory">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id} 
              className="relative group transition-all duration-500 pb-20 flex-shrink-0 w-[85vw] sm:w-[400px] lg:w-auto snap-center"
            >
              {/* Background Product Image */}
              <div className="aspect-square rounded-[2rem] overflow-hidden bg-gray-100 shadow-md group-hover:shadow-xl transition-shadow">
                <img src={t.image} className="w-full h-full object-cover" alt="Product" />
              </div>

              {/* Floating Content Card */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-3xl shadow-xl p-6 flex flex-col items-center text-center border border-gray-50">
                <div className="flex space-x-1 text-[#facc15] mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <h4 className="text-gray-900 font-bold text-[13px] uppercase mb-2 tracking-wide">
                  {t.title}
                </h4>
                <p className="text-gray-500 text-[12px] leading-relaxed mb-5 italic line-clamp-3">
                  "{t.content}"
                </p>

                {/* Name Pill */}
                <div 
                  className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm transition-transform hover:scale-105 ${t.primary ? 'bg-[#006d3e] text-white' : 'bg-green-50 text-[#006d3e]'}`}
                >
                  {t.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
