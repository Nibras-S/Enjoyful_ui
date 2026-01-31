import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import PublicLayout from '@/components/common/PublicLayout';
import HomeView from '@/pages/Home/HomeView';
import ListingView from '@/pages/Listing/ListingView';
import ProductDetailView from '@/pages/ProductDetail/ProductDetailView';
import AdminLogin from '@/pages/Admin/AdminLogin';
import AdminDashboard from '@/pages/Admin/AdminDashboard';
import { Product, Category } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const App: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Backend State Management
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    fetch(`${API_BASE_URL}/products`),
                    fetch(`${API_BASE_URL}/categories`)
                ]);
                const [prodData, catData] = await Promise.all([
                    prodRes.json(),
                    catRes.json()
                ]);
                
                if (prodData.success) setProducts(prodData.data);
                if (catData.success) setCategories(catData.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const bestsellerProducts = products.filter(p => p.is_best_seller && p.is_active);
    const activeProducts = products.filter(p => p.is_active);
    const filteredProducts = activeProducts.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    const activeCategories = categories.filter(c => c.status === 'active');

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="w-12 h-12 border-4 border-[#006d3e] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="animate-fadeIn">
            <Routes>
                {/* Admin Routes - No Layout */}
                <Route path="/admin/login" element={
                    <AdminLogin onLogin={() => navigate('/admin/dashboard')} onCancel={() => navigate('/')} />
                } />
                <Route path="/admin/dashboard" element={
                    <AdminDashboard
                        products={products}
                        categories={categories}
                        onUpdateProducts={setProducts}
                        onUpdateCategories={setCategories}
                        onLogout={() => navigate('/')}
                    />
                } />

                {/* Public Routes with Layout */}
                <Route path="/*" element={
                    <PublicLayout
                        onHomeClick={() => {
                            setSearchQuery('');
                            navigate('/');
                        }}
                        onCategoryClick={(id, resetSearch = true) => {
                            if (resetSearch) setSearchQuery('');
                            navigate(`/category/${id}`);
                        }}
                        onAdminClick={() => navigate('/admin/login')}
                        searchQuery={searchQuery}
                        onSearch={setSearchQuery}
                        filteredProducts={filteredProducts}
                        onProductClick={(p) => {
                            setSearchQuery('');
                            navigate(`/product/${p.id}`);
                        }}
                    >
                        <Routes>
                            <Route index element={
                                <HomeView
                                    products={filteredProducts}
                                    categories={activeCategories}
                                    bestsellerProducts={bestsellerProducts}
                                    onProductClick={(p) => navigate(`/product/${p.id}`)}
                                />
                            } />
                            <Route path="category/:id" element={
                                <ListingView
                                    products={filteredProducts}
                                    categories={categories}
                                    onProductClick={(p) => navigate(`/product/${p.id}`)}
                                    onCategoryChange={(id) => navigate(`/category/${id}`)}
                                    onHomeClick={() => {
                                        setSearchQuery('');
                                        navigate('/');
                                    }}
                                    searchQuery={searchQuery}
                                />
                            } />
                            <Route path="product/:id" element={
                                <ProductDetailView
                                    allProducts={products}
                                    onHomeClick={() => navigate('/')}
                                    onProductClick={(p) => navigate(`/product/${p.id}`)}
                                />
                            } />
                        </Routes>
                    </PublicLayout>
                } />
            </Routes>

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
        </div>
    );
};

export default App;
