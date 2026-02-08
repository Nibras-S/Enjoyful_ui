import React from 'react';

/** JOYFUL® logo: geometric O + Joy-in-Motion badge (yellow dot on j). Optional tagline and size. */
interface Props {
    variant?: 'default' | 'baby' | 'home' | 'glow' | 'days';
    showTagline?: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const VARIANT_COLORS = {
    default: { o: '#7C3AED', dot: '#FACC15' },   // purple, yellow
    baby:    { o: '#0EA5E9', dot: '#0EA5E9' },   // light blue
    home:   { o: '#0D9488', dot: '#0D9488' },   // teal
    glow:   { o: '#DC2626', dot: '#DC2626' },   // red
    days:   { o: '#7F1D1D', dot: '#7F1D1D' },   // dark red / maroon
};

const JoyfulLogo: React.FC<Props> = ({ variant = 'default', showTagline = true, size = 'md', className = '' }) => {
    const colors = VARIANT_COLORS[variant];
    const sizeClass = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl';
    const taglineClass = size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[10px] sm:text-xs';

    return (
        <div className={`flex flex-col items-center justify-center ${className}`}>
            <div className={`font-black tracking-tight ${sizeClass}`} style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                <span className="text-black">
                    <span className="relative inline-block">
                        J
                        <span
                            className="absolute -top-0.5 left-[0.35em] w-[0.25em] h-[0.25em] rounded-full"
                            style={{ backgroundColor: colors.dot }}
                        />
                    </span>
                    <span style={{ color: colors.o }}>o</span>
                    yful
                </span>
                <sup className="text-[0.5em] font-bold ml-0.5 align-super">®</sup>
            </div>
            {showTagline && (
                <p className={`${taglineClass} text-gray-600 font-medium tracking-wide mt-0.5`}>
                    Where joy meets care.
                </p>
            )}
        </div>
    );
};

export default JoyfulLogo;
