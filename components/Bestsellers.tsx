
import React from 'react';
import { BESTSELLERS } from '../constants';

const BestsellerCard: React.FC<any> = ({ item }) => (
  <div className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col hover:shadow-lg transition-shadow cursor-default">
    <div className="relative aspect-square mb-4 bg-gray-50 rounded-lg overflow-hidden">
      <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
      <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
        {item.discount}
      </span>
    </div>
    <div className="flex-grow space-y-1">
      <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h3>
      <p className="text-[10px] font-bold text-[#006d3e] uppercase mb-2">{item.tag}</p>
      <div className="flex items-center space-x-1 text-[#facc15]">
        <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        <span className="text-[10px] text-gray-500 font-bold">{item.rating} | {item.reviews} Reviews</span>
      </div>
      <div className="flex items-center space-x-2 pt-2 border-t border-gray-50 mt-2">
        <span className="text-xs text-gray-400 line-through">MRP: AED {item.mrp}</span>
        <span className="text-sm font-bold text-[#006d3e]">AED {item.price}</span>
      </div>
      <p className="text-[8px] text-gray-400 uppercase font-bold tracking-widest pt-2">Informational Only</p>
    </div>
  </div>
);

const Bestsellers: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-[#006d3e]">Our Bestsellers</h2>
            <p className="text-gray-600 text-sm max-w-2xl">
              Explore the top-rated Mother Sparsh essentials preferred by moms in the UAE.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BESTSELLERS.map(item => <BestsellerCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
