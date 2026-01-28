import React from 'react';
import { PARTNER_LOGOS } from '@/data/constants';

const Partners: React.FC = () => {
    return (
        <div className="bg-white">
            {/* Also Available On Section */}
            <section className="py-16 border-t border-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-2xl lg:text-3xl font-black text-[#006d3e] text-center mb-12 uppercase tracking-[0.1em]">
                        Also available on
                    </h2>
                    <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-24">
                        {PARTNER_LOGOS.map((partner) => (
                            <div key={partner.name} className="h-10 w-32 flex items-center justify-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
                                <img
                                    src={partner.url}
                                    alt={partner.name}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Philosophy Section - Matches new screenshot */}
            <section className="relative overflow-hidden bg-[#eff8e8] py-20 lg:py-32">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="space-y-10 z-10 text-center lg:text-left">
                        <h2 className="text-4xl lg:text-5xl font-black text-[#006d3e] leading-tight tracking-tight italic">
                            Mother Sparsh...
                        </h2>
                        <div className="space-y-6 max-w-lg mx-auto lg:mx-0">
                            <p className="text-gray-800 text-lg lg:text-xl font-medium leading-relaxed">
                                We believe in the beauty of Indian values and the wisdom of ancient rituals. In Providing the Purest Care for babies,
                                ensuring every moment is filled with love and care.
                            </p>
                        </div>
                        <button className="bg-[#006d3e] text-white px-10 py-4 rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-lg">
                            Read About Mother Sparsh
                        </button>
                    </div>

                    <div className="relative">
                        <div className="relative z-10">
                            <img
                                src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Values_Image.jpg?v=1614332021"
                                alt="Mother Sparsh Values"
                                className="w-full h-auto object-cover rounded-3xl"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800";
                                }}
                            />
                        </div>
                        {/* Decorative Vine Layer (Simulated with Absolute SVG or PNG) */}
                        <div className="absolute top-0 right-0 w-full h-full -z-0 pointer-events-none overflow-hidden opacity-60">
                            <svg className="w-full h-full text-[#006d3e]/20" viewBox="0 0 400 400">
                                <path d="M400,0 Q350,100 300,50 T200,100 T100,50 T0,100" fill="none" stroke="currentColor" strokeWidth="20" strokeDasharray="10 5" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Partners;
