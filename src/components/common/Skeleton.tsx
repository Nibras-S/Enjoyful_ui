import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <div className={`bg-gray-200 animate-pulse rounded ${className}`}></div>
    );
};

export const ProductCardSkeleton: React.FC = () => {
    return (
        <div className="flex flex-col space-y-4">
            <Skeleton className="aspect-square rounded-2xl" />
            <div className="space-y-2 px-1">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="h-10 w-full rounded-xl" />
        </div>
    );
};
