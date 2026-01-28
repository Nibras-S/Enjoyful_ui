import React, { useState } from 'react';
import { Product, Category } from '@/types';

interface Props {
    products: Product[];
    categories: Category[];
    onUpdateProducts: (products: Product[]) => void;
    onUpdateCategories: (categories: Category[]) => void;
    onLogout: () => void;
}

const AdminDashboard: React.FC<Props> = ({ products, categories, onUpdateProducts, onUpdateCategories, onLogout }) => {
    const [activeTab, setActiveTab] = useState<'products' | 'categories'>('products');
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

    // --- Category Handlers ---
    const handleSaveCategory = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const categoryData: Partial<Category> = {
            name: formData.get('name') as string,
            slug: (formData.get('name') as string).toLowerCase().replace(/\s+/g, '-'),
            status: formData.get('status') as any,
        };

        if (editingCategory) {
            onUpdateCategories(categories.map(c => c.id === editingCategory.id ? { ...c, ...categoryData } : c));
        } else {
            const newCat: Category = {
                id: `cat-${Date.now()}`,
                name: categoryData.name!,
                slug: categoryData.slug!,
                status: categoryData.status!,
                bgColor: '#f8fafc',
                borderColor: '#e2e8f0'
            };
            onUpdateCategories([...categories, newCat]);
        }
        setIsCategoryModalOpen(false);
        setEditingCategory(null);
    };

    const handleDeleteCategory = (id: string) => {
        if (confirm('Delete category? Warning: Products assigned to this category will become unlinked.')) {
            onUpdateCategories(categories.filter(c => c.id !== id));
        }
    };

    // --- Product Handlers ---
    const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const productData: Partial<Product> = {
            title: formData.get('title') as string,
            subtitle: formData.get('subtitle') as string,
            price: parseFloat(formData.get('price') as string),
            mrp: parseFloat(formData.get('mrp') as string),
            category_id: formData.get('category_id') as string,
            is_active: formData.get('status') === 'active',
        };

        if (editingProduct) {
            onUpdateProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...productData } : p));
        } else {
            const newProd: Product = {
                ...products[0], // Copying defaults for simulation
                id: `p-${Date.now()}`,
                title: productData.title!,
                subtitle: productData.subtitle!,
                price: productData.price!,
                mrp: productData.mrp!,
                category_id: productData.category_id!,
                is_active: productData.is_active!,
                is_best_seller: false,
                images: ['https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=800'] // Mock Cloudinary URL
            };
            onUpdateProducts([newProd, ...products]);
        }
        setIsProductModalOpen(false);
        setEditingProduct(null);
    };

    const handleToggleBestSeller = (id: string) => {
        onUpdateProducts(products.map(p => p.id === id ? { ...p, is_best_seller: !p.is_best_seller } : p));
    };

    return (
        <div className="bg-[#f8fafc] min-h-screen p-6 lg:p-12 font-['Inter']">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#006d3e] rounded-2xl flex items-center justify-center shadow-lg shadow-green-900/20">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tighter">Staff Portal</h1>
                            <p className="text-[10px] font-bold text-[#006d3e] uppercase tracking-widest">Supabase + Cloudinary Backend</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                            <button onClick={() => setActiveTab('products')} className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-[#006d3e] text-white' : 'text-gray-400'}`}>Products</button>
                            <button onClick={() => setActiveTab('categories')} className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'categories' ? 'bg-[#006d3e] text-white' : 'text-gray-400'}`}>Categories</button>
                        </div>
                        <button onClick={onLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                        </button>
                    </div>
                </header>

                {activeTab === 'products' ? (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">Product Inventory</h2>
                            <button onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }} className="bg-[#006d3e] text-white px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest">+ New Product</button>
                        </div>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                    <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                                        <th className="px-8 py-5">Product Info</th>
                                        <th className="px-8 py-5">Category</th>
                                        <th className="px-8 py-5">Price (AED)</th>
                                        <th className="px-8 py-5">Bestseller</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {products.map(p => (
                                        <tr key={p.id} className="hover:bg-gray-50/30 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center space-x-4">
                                                    <img src={p.images[0]} className="w-10 h-10 rounded-lg object-contain bg-gray-50 border" />
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-800">{p.title}</div>
                                                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{p.subtitle}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-[10px] font-black text-[#006d3e] bg-green-50 px-3 py-1 rounded-full border border-green-100">
                                                    {categories.find(c => c.id === p.category_id)?.name || 'Uncategorized'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-sm font-black text-gray-900">{p.price.toFixed(2)}</div>
                                                <div className="text-[10px] text-gray-300 line-through italic">{p.mrp.toFixed(2)}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button onClick={() => handleToggleBestSeller(p.id)} className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${p.is_best_seller ? 'bg-orange-100 text-orange-600 border border-orange-200' : 'bg-gray-100 text-gray-400'}`}>
                                                    {p.is_best_seller ? '★ Bestseller' : 'Featured?'}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button onClick={() => { setEditingProduct(p); setIsProductModalOpen(true); }} className="p-2 text-gray-300 hover:text-blue-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">Category CMS</h2>
                            <button onClick={() => { setEditingCategory(null); setIsCategoryModalOpen(true); }} className="bg-[#006d3e] text-white px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest">+ New Category</button>
                        </div>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                    <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                                        <th className="px-8 py-5">Name & Slug</th>
                                        <th className="px-8 py-5">Product Count</th>
                                        <th className="px-8 py-5">Visibility</th>
                                        <th className="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {categories.map(c => (
                                        <tr key={c.id}>
                                            <td className="px-8 py-6">
                                                <div className="text-sm font-bold text-gray-800">{c.name}</div>
                                                <div className="text-[10px] text-gray-400 font-mono tracking-tighter">/{c.slug}</div>
                                            </td>
                                            <td className="px-8 py-6 text-sm font-medium text-gray-500">
                                                {products.filter(p => p.category_id === c.id).length} Products
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${c.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                    {c.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right space-x-2">
                                                <button onClick={() => { setEditingCategory(c); setIsCategoryModalOpen(true); }} className="p-2 text-gray-300 hover:text-blue-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                                                <button onClick={() => handleDeleteCategory(c.id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* --- Modals --- */}
            {isProductModalOpen && (
                <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-gray-900/40 backdrop-blur-md">
                    <form onSubmit={handleSaveProduct} className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl p-10 space-y-6">
                        <h3 className="text-2xl font-black text-gray-900">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Product Title</label>
                                <input name="title" defaultValue={editingProduct?.title} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#006d3e] outline-none text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Price (AED)</label>
                                <input name="price" type="number" step="0.01" defaultValue={editingProduct?.price} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#006d3e] outline-none text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Category</label>
                                <select name="category_id" defaultValue={editingProduct?.category_id} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#006d3e] outline-none text-sm">
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="submit" className="flex-1 bg-[#006d3e] text-white py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest">Save Record</button>
                            <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-8 text-gray-400 font-bold uppercase text-[10px]">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {isCategoryModalOpen && (
                <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-gray-900/40 backdrop-blur-md">
                    <form onSubmit={handleSaveCategory} className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl p-10 space-y-6">
                        <h3 className="text-2xl font-black text-gray-900">{editingCategory ? 'Edit Category' : 'New Category'}</h3>
                        <div>
                            <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Category Name</label>
                            <input name="name" defaultValue={editingCategory?.name} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-[#006d3e]" />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Status</label>
                            <select name="status" defaultValue={editingCategory?.status} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="submit" className="flex-1 bg-[#006d3e] text-white py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest">Create Category</button>
                            <button type="button" onClick={() => setIsCategoryModalOpen(false)} className="px-6 text-gray-400 font-bold uppercase text-[10px]">Back</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
