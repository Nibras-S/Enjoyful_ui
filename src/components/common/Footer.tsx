import React from 'react';
import { FOOTER_LINKS } from '@/data/constants';

interface Props {
    onAdminClick: () => void;
}

const Footer: React.FC<Props> = ({ onAdminClick }) => {
    return (
        <footer className="bg-[#004d2e] text-white pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
                {/* Column 1: Shop Now */}
                <div className="space-y-6">
                    <h4 className="text-base font-black uppercase tracking-widest text-white border-b border-white/10 pb-4">Shop Range</h4>
                    <ul className="space-y-3">
                        {FOOTER_LINKS.shopNow.map(link => (
                            <li key={link}><a href="#" className="text-gray-200 hover:text-white transition-colors text-sm font-medium">{link}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Column 2: Categories */}
                <div className="space-y-6">
                    <h4 className="text-base font-black uppercase tracking-widest text-white border-b border-white/10 pb-4">Categories</h4>
                    <ul className="space-y-3">
                        {FOOTER_LINKS.categories.map(link => (
                            <li key={link}><a href="#" className="text-gray-200 hover:text-white transition-colors text-sm font-medium">{link}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Column 3: Useful Links */}
                <div className="space-y-6">
                    <h4 className="text-base font-black uppercase tracking-widest text-white border-b border-white/10 pb-4">UAE Operations</h4>
                    <ul className="space-y-3">
                        {FOOTER_LINKS.usefulLinks.map(link => (
                            <li key={link}><a href="#" className="text-gray-200 hover:text-white transition-colors text-sm font-medium">{link}</a></li>
                        ))}
                        <li>
                            <button
                                onClick={onAdminClick}
                                className="text-gray-400 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest mt-4 flex items-center space-x-2"
                            >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                <span>Staff Portal Access</span>
                            </button>
                        </li>
                    </ul>
                </div>

                {/* Column 4: Contact (UAE) */}
                <div className="space-y-8">
                    <h4 className="text-base font-black uppercase tracking-widest text-white border-b border-white/10 pb-4">Connect with Us</h4>
                    <div className="space-y-5 text-sm font-medium text-gray-100">
                        <p><span className="font-black text-white">UAE Care :</span> +971 4 XXX XXXX</p>
                        <p><span className="font-black text-white">WhatsApp :</span> +971 50 XXX XXXX</p>
                        <p>
                            <span className="font-black text-white">Email :</span><br />
                            <a href="mailto:care.uae@mothersparsh.com" className="hover:underline">care.uae@mothersparsh.com</a>
                        </p>
                    </div>

                    {/* Social Icons */}
                    <div className="flex flex-wrap gap-4 pt-4">
                        {['in', 'x', 'fb', 'pt', 'ig', 'yt'].map((icon) => (
                            <a key={icon} href="#" className="w-8 h-8 rounded bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all text-xs font-black uppercase">
                                {icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 text-center space-y-4">
                <p className="text-[10px] sm:text-[11px] font-black text-white uppercase tracking-[0.2em] bg-white/10 py-2.5 rounded-full inline-block px-8">
                    Showcase Only - Read Only Mode for UAE Market
                </p>
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
                    © 2024, Mother Sparsh UAE. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
