import React, { useState, useEffect } from 'react';
import PublicLayout from '@/components/common/PublicLayout';
import HomeView from '@/pages/Home/HomeView';
import ListingView from '@/pages/Listing/ListingView';
import ProductDetailView from '@/pages/ProductDetail/ProductDetailView';
import AdminLogin from '@/pages/Admin/AdminLogin';
import AdminDashboard from '@/pages/Admin/AdminDashboard';
import { Product, Category } from '@/types';
import { apiFetch } from '@/utils/api';

const App: React.FC = () => {
    // Supabase Simulators: Central State Management
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    apiFetch('/products'),
                    apiFetch('/categories')
                ]);
                setProducts(productsRes.data);
                setCategories(categoriesRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Navigation
    const [view, setView] = useState<'HOME' | 'LISTING' | 'DETAILS' | 'ADMIN_LOGIN' | 'ADMIN_DASHBOARD'>('HOME');
    const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
    const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setView('DETAILS');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleGoHome = () => {
        setView('HOME');
        setSelectedCategoryId('all');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCategoryClick = (id: string) => {
        setSelectedCategoryId(id);
        setView('LISTING');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Admin Logic
    if (view === 'ADMIN_LOGIN') {
        return <AdminLogin onLogin={() => setView('ADMIN_DASHBOARD')} onCancel={handleGoHome} />;
    }

    if (view === 'ADMIN_DASHBOARD') {
        return (
            <AdminDashboard
                products={products}
                categories={categories}
                onUpdateProducts={setProducts}
                onUpdateCategories={setCategories}
                onLogout={handleGoHome}
            />
        );
    }

    const bestsellerProducts = products.filter(p => p.is_best_seller && p.is_active);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="animate-pulse flex flex-col items-center space-y-4">
                    <img src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Logo_400x400.png?v=1614332021" className="h-12 opacity-50" alt="Loading..." />
                    <div className="h-1 w-32 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#006d3e] animate-loadingBar"></div>
                    </div>
                </div>
                <style>{`
                    @keyframes loadingBar {
                        0% { transform: translateX(-100%); }
                        100% { transform: translateX(100%); }
                    }
                    .animate-loadingBar {
                        width: 100%;
                        animation: loadingBar 1.5s infinite ease-in-out;
                    }
                `}</style>
            </div>
        );
    }

    return (
        <PublicLayout
            onHomeClick={handleGoHome}
            onCategoryClick={handleCategoryClick}
            onAdminClick={() => setView('ADMIN_LOGIN')}
        >
            <div className="animate-fadeIn">
                {view === 'HOME' && (
                    <HomeView
                        products={products}
                        categories={categories.filter(c => c.status === 'active')}
                        bestsellerProducts={bestsellerProducts}
                        onProductClick={handleProductClick}
                    />
                )}
                {view === 'LISTING' && (
                    <ListingView
                        products={products}
                        category={selectedCategoryId}
                        categories={categories}
                        onProductClick={handleProductClick}
                        onCategoryChange={handleCategoryClick}
                        onHomeClick={handleGoHome}
                    />
                )}
                {view === 'DETAILS' && (
                    <ProductDetailView
                        product={selectedProduct}
                        allProducts={products}
                        onHomeClick={handleGoHome}
                        onProductClick={handleProductClick}
                    />
                )}
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
        </PublicLayout>
    );
};

export default App;
