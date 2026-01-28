import React from 'react';

const TrustBadges: React.FC = () => {
    const badges = [
        { t: "India's #1 Choice", d: 'Preferred by pediatricians', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
        { t: 'Pure & Gentle', d: '99% Pure Water Formulation', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        { t: 'Clinically Proven', d: 'Zero Irritation Score', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.722 2.166a2 2 0 01-3.674 0l-.722-2.166a2 2 0 00-1.96-1.414l-2.387.477a2 2 0 00-1.022.547l-1.428 1.428a2 2 0 01-3.32-1.228l-.341-2.387a2 2 0 00-1.168-1.574l-2.166-.722a2 2 0 010-3.674l2.166-.722a2 2 0 001.168-1.574l.341-2.387a2 2 0 013.32-1.228l1.428 1.428a2 2 0 001.022.547l2.387.477a2 2 0 001.96-1.414l.722-2.166a2 2 0 013.674 0l.722 2.166a2 2 0 001.96 1.414l2.387-.477a2 2 0 001.022-.547l1.428-1.428a2 2 0 013.32 1.228l.341 2.387a2 2 0 001.168 1.574l2.166.722a2 2 0 010 3.674l-2.166.722a2 2 0 00-1.168 1.574l-.341 2.387a2 2 0 01-3.32 1.228l-1.428-1.428z' },
        { t: 'Plant Powered', d: '100% Biodegradable Fabric', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z' }
    ];

    return (
        <section className="bg-white py-16 lg:py-24 border-t border-gray-50">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
                {badges.map((badge, i) => (
                    <div key={i} className="flex flex-col items-center text-center space-y-3 lg:space-y-4 group">
                        <div className="w-16 h-16 lg:w-20 lg:h-20 bg-[#f0f9f4] rounded-2xl lg:rounded-3xl flex items-center justify-center shadow-inner group-hover:bg-[#006d3e]/10 transition-colors">
                            <svg className="w-8 h-8 lg:w-10 lg:h-10 text-[#006d3e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={badge.icon} />
                            </svg>
                        </div>
                        <div className="space-y-1">
                            <h4 className="text-[11px] lg:text-sm font-black text-gray-900 uppercase tracking-widest">{badge.t}</h4>
                            <p className="text-[9px] lg:text-[11px] text-gray-500 font-medium">{badge.d}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBadges;
