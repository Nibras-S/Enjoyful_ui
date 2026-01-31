import React, { useState } from 'react';
import { TESTIMONIALS } from '@/data/constants';

const Testimonials: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(1); // Start with center item (index 1) active

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    // Helper to determine position relative to active index
    const getPosition = (index: number) => {
        if (index === activeIndex) return 'center';
        if (index === (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length) return 'left';
        if (index === (activeIndex + 1) % TESTIMONIALS.length) return 'right';
        return 'hidden';
    };

    return (
        <section className="py-12 lg:py-16 bg-white overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center">

                    {/* Carousel Container */}
                    <div className="relative w-full h-[500px] flex items-center justify-center">

                        {/* Navigation Arrows (Desktop) */}
                        <button
                            onClick={handlePrev}
                            className="absolute left-0 lg:left-32 z-30 p-2 text-gray-400 hover:text-gray-900 focus:outline-none"
                        >
                            <svg className="w-10 h-10 lg:w-16 lg:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button
                            onClick={handleNext}
                            className="absolute right-0 lg:right-32 z-30 p-2 text-gray-400 hover:text-gray-900 focus:outline-none"
                        >
                            <svg className="w-10 h-10 lg:w-16 lg:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 5l7 7-7 7" /></svg>
                        </button>

                        {/* Cards */}
                        {TESTIMONIALS.map((t, i) => {
                            const pos = getPosition(i);
                            // Styles based on position
                            let cardStyle = "transition-all duration-500 ease-in-out absolute";
                            let scale = "scale-75 opacity-60 z-0";
                            let translate = "";

                            if (pos === 'center') {
                                scale = "scale-100 opacity-100 z-20 shadow-2xl";
                                translate = "translate-x-0";
                            } else if (pos === 'left') {
                                scale = "scale-75 opacity-60 z-10";
                                translate = "-translate-x-[60%] lg:-translate-x-[400px]"; // Adjusted spacing
                            } else if (pos === 'right') {
                                scale = "scale-75 opacity-60 z-10";
                                translate = "translate-x-[60%] lg:translate-x-[400px]"; // Adjusted spacing
                            } else {
                                scale = "scale-0 opacity-0 z-0"; // Hide others
                            }

                            return (
                                <div
                                    key={t.id}
                                    className={`${cardStyle} ${scale} ${translate} w-[280px] sm:w-[320px] lg:w-[380px] flex flex-col items-center`}
                                    style={{ transform: pos === 'center' ? 'scale(1) translateX(0)' : pos === 'left' ? 'scale(0.8) translateX(-110%)' : 'scale(0.8) translateX(110%)' }}
                                // I'll override the tailwind classes with inline styles for precise transform logic or just strictly use classes. 
                                // Actually, mixed logic can be tricky. Let's simplify and rely on the classes I prepared above but `translate` variable needs to be applied carefully.
                                >
                                    {/* Override styles for cleaner easier logic */}
                                    {/* Re-doing the layout inside the card for that "Review" look */}

                                    {/* Image Part */}
                                    <div className={`relative w-full aspect-square rounded-[30px] overflow-hidden mb-[-50px] ${pos === 'center' ? 'shadow-lg' : ''}`}>
                                        <img src={t.image} alt={t.author} className="w-full h-full object-cover" />
                                    </div>

                                    {/* Content Card (White Part) */}
                                    <div className={`relative w-[90%] bg-white rounded-[30px] p-6 lg:p-8 flex flex-col items-center text-center ${pos === 'center' ? 'shadow-2xl' : 'shadow-md border border-gray-100'}`}>

                                        {/* Stars */}
                                        <div className="flex space-x-1 text-[#facc15] mb-3">
                                            {[...Array(t.rating)].map((_, idx) => (
                                                <svg key={idx} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            ))}
                                        </div>

                                        {/* Title */}
                                        <h4 className="font-black text-gray-900 text-sm lg:text-base mb-2 underline decoration-gray-200 decoration-2 underline-offset-4">
                                            {t.title}
                                        </h4>

                                        {/* Content */}
                                        <p className="text-gray-500 text-xs lg:text-sm leading-relaxed mb-6 font-medium">
                                            {t.content}
                                        </p>

                                        {/* Author Button/Pill */}
                                        <div className={`px-6 py-2.5 rounded-full text-[10px] lg:text-xs font-black uppercase tracking-widest text-white ${pos === 'center' ? 'bg-[#006d3e]' : 'bg-[#a3b8b0]'}`}>
                                            {t.author}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex items-center space-x-2 mt-8">
                        {TESTIMONIALS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? 'bg-[#006d3e] w-4' : 'bg-gray-300'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
