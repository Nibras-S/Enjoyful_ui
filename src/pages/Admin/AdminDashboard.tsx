import React, { useState } from 'react';
import { Product, Category } from '@/types';
import { apiFetch, getUploadsBaseUrl } from '@/utils/api';

function normalizeCategory(row: any): Category {
    return { id: row.id, name: row.name, slug: row.slug, status: row.status === 'inactive' ? 'inactive' : 'active', image: row.image, bgColor: row.bg_color ?? row.bgColor, borderColor: row.border_color ?? row.borderColor, created_at: row.created_at };
}

interface Props {
    products: Product[];
    categories: Category[];
    onUpdateProducts: (products: Product[]) => void;
    onUpdateCategories: (categories: Category[]) => void;
    onLogout: () => void;
}

const AdminDashboard: React.FC<Props> = ({ products, categories, onUpdateProducts, onUpdateCategories, onLogout }) => {
    const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'uploads'>('products');
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    
    // Bulk Onboarding
    const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
    const [bulkResults, setBulkResults] = useState<any>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadLog, setUploadLog] = useState<{ message: string, phase: string }[]>([]);
    const [uploadProgress, setUploadProgress] = useState<{ current: number, total: number } | null>(null);

    // Upload History
    const [uploadHistory, setUploadHistory] = useState<any[]>([]);
    const [selectedHistoryErrors, setSelectedHistoryErrors] = useState<string[] | null>(null);

    React.useEffect(() => {
        fetchUploadHistory();
    }, []);

    const fetchUploadHistory = async () => {
        try {
            const res = await apiFetch('/uploads/history');
            setUploadHistory(res.data);
        } catch (err) {
            console.error('Failed to fetch history:', err);
        }
    };

    const handleBulkUpload = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const file = formData.get('file') as File;
        if (!file) return;

        setUploading(true);
        setBulkResults(null);
        setUploadLog([{ phase: 'UPLOAD', message: 'Sending ZIP to server...' }]);
        setUploadProgress(null);

        const token = localStorage.getItem('admin_token');
        const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:5000/api';

        try {
            const response = await fetch(`${API_URL}/products/bulk`, {
                method: 'POST',
                headers: token ? { 'Authorization': `Bearer ${token}` } : {},
                body: formData,
            });

            if (!response.ok) throw new Error('Upload failed');

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();

            if (!reader) throw new Error('No stream reader');

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n').filter(l => l.trim());

                for (const line of lines) {
                    try {
                        const status = JSON.parse(line);
                        setUploadLog(prev => [{ phase: status.phase, message: status.message || prev[0].message }, ...prev.slice(0, 4)]);
                        
                        if (status.current) {
                            setUploadProgress({ current: status.current, total: status.total });
                        }

                        if (status.phase === 'COMPLETED') {
                            setBulkResults(status.results);
                            const productsRes = await apiFetch('/products');
                            onUpdateProducts(productsRes.data);
                            fetchUploadHistory();
                        }
                        
                        if (status.phase === 'ERROR') {
                            throw new Error(status.message);
                        }
                    } catch (err) {
                        console.error('Error parsing status chunk:', err);
                    }
                }
            }
        } catch (err: any) {
            alert(err.message || 'Bulk upload failed');
        } finally {
            setUploading(false);
        }
    };

    // --- Category Handlers ---
    const handleSaveCategory = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name') as string;
        const slug = name.toLowerCase().replace(/\s+/g, '-');
        const status = formData.get('status') as 'active' | 'inactive';
        const payload = {
            name, slug, status, image: (editingCategory as any)?.image,
            bg_color: (editingCategory as any)?.bg_color ?? (editingCategory as any)?.bgColor ?? '#f8fafc',
            border_color: (editingCategory as any)?.border_color ?? (editingCategory as any)?.borderColor ?? '#e2e8f0',
        };

        try {
            if (editingCategory) {
                await apiFetch(`/categories/${editingCategory.id}`, { method: 'PUT', body: JSON.stringify(payload) });
            } else {
                await apiFetch('/categories', { method: 'POST', body: JSON.stringify(payload) });
            }
            const res = await apiFetch('/categories');
            onUpdateCategories((res.data || []).map(normalizeCategory));
            setIsCategoryModalOpen(false);
            setEditingCategory(null);
        } catch (err: any) {
            alert(err.message || 'Failed to save category');
        }
    };

    const handleDeleteCategory = async (id: string) => {
        if (!confirm('Delete category? Warning: Products assigned to this category will become unlinked.')) return;
        try {
            await apiFetch(`/categories/${id}`, { method: 'DELETE' });
            const res = await apiFetch('/categories');
            onUpdateCategories((res.data || []).map(normalizeCategory));
        } catch (err: any) {
            alert(err.message || 'Failed to delete category');
        }
    };

    const [uploadingImages, setUploadingImages] = useState(false);
    const [previewImages, setPreviewImages] = useState<string[]>([]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploadingImages(true);
        const uploadedUrls: string[] = [];

        for (let i = 0; i < files.length; i++) {
            const formData = new FormData();
            formData.append('image', files[i]);

            try {
                const data = await apiFetch('/upload', {
                    method: 'POST',
                    body: formData,
                });
                if (data.success) {
                    uploadedUrls.push(data.url);
                }
            } catch (err) {
                console.error('Upload failed:', err);
            }
        }

        setPreviewImages(prev => [...prev, ...uploadedUrls]);
        setUploadingImages(false);
    };

    // --- Product Handlers ---
    const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        
        const productData: any = {
            title: formData.get('title') as string,
            subtitle: formData.get('subtitle') as string,
            price: parseFloat(formData.get('price') as string),
            mrp: parseFloat(formData.get('mrp') as string),
            discount: formData.get('discount') as string,
            category_id: formData.get('category_id') as string,
            description: formData.get('description') as string,
            suitability: formData.get('suitability') as string,
            features: (formData.get('features') as string).split('|').map(s => s.trim()),
            ingredients: (formData.get('ingredients') as string).split('|').map(s => s.trim()),
            how_to_use: (formData.get('how_to_use') as string).split('|').map(s => s.trim()),
            is_active: formData.get('status') === 'active',
            images: previewImages,
        };

        try {
            if (editingProduct) {
                await apiFetch(`/products/${editingProduct.id}`, {
                    method: 'PUT',
                    body: JSON.stringify(productData),
                });
            } else {
                await apiFetch('/products', {
                    method: 'POST',
                    body: JSON.stringify(productData),
                });
            }
            
            const productsRes = await apiFetch('/products');
            onUpdateProducts(productsRes.data);
            setIsProductModalOpen(false);
            setEditingProduct(null);
            setPreviewImages([]);
        } catch (err: any) {
            alert(err.message || 'Failed to save product');
        }
    };

    const handleToggleBestSeller = async (id: string) => {
        const product = products.find(p => p.id === id);
        if (!product) return;
        try {
            await apiFetch(`/products/${id}`, { method: 'PUT', body: JSON.stringify({ is_best_seller: !product.is_best_seller }) });
            const res = await apiFetch('/products');
            onUpdateProducts(res.data);
        } catch (err: any) {
            alert(err.message || 'Failed to update product');
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Delete this product? This cannot be undone.')) return;
        try {
            await apiFetch(`/products/${id}`, { method: 'DELETE' });
            const res = await apiFetch('/products');
            onUpdateProducts(res.data);
        } catch (err: any) {
            alert(err.message || 'Failed to delete product');
        }
    };

    return (
        <div className="bg-[#f8fafc] min-h-screen p-6 lg:p-12 font-['Inter']">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#7C3AED] rounded-2xl flex items-center justify-center shadow-lg shadow-violet-900/20">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tighter">Staff Portal</h1>
                            <p className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-widest">JOYFUL® Catalog · UAE</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                            <button onClick={() => setActiveTab('products')} className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-[#7C3AED] text-white' : 'text-gray-400'}`}>Products</button>
                            <button onClick={() => setActiveTab('categories')} className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'categories' ? 'bg-[#7C3AED] text-white' : 'text-gray-400'}`}>Categories</button>
                            <button onClick={() => setActiveTab('uploads')} className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'uploads' ? 'bg-[#7C3AED] text-white' : 'text-gray-400'}`}>Uploads</button>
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
                            <div className="flex space-x-3">
                                <button 
                                    onClick={() => setIsBulkModalOpen(true)}
                                    className="bg-gray-100 text-gray-600 px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all"
                                >
                                    Bulk Onboard (ZIP)
                                </button>
                                <button onClick={() => { setEditingProduct(null); setPreviewImages([]); setIsProductModalOpen(true); }} className="bg-[#7C3AED] text-white px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest">+ New Product</button>
                            </div>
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
                                    {products.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-medium italic text-sm">No products yet. Add one or use Bulk Onboard.</td>
                                        </tr>
                                    ) : products.map(p => (
                                        <tr key={p.id} className="hover:bg-gray-50/30 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center space-x-4">
                                                    {p.images?.[0] ? (
                                                        <img src={p.images[0].startsWith('/') ? getUploadsBaseUrl() + p.images[0] : p.images[0]} className="w-10 h-10 rounded-lg object-contain bg-gray-50 border" alt="" />
                                                    ) : (
                                                        <div className="w-10 h-10 rounded-lg bg-gray-100 border flex items-center justify-center text-gray-300 text-xs">—</div>
                                                    )}
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-800">{p.title}</div>
                                                        <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{p.subtitle}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-[10px] font-black text-[#7C3AED] bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
                                                    {categories.find(c => c.id === p.category_id)?.name || 'Uncategorized'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="text-sm font-black text-gray-900">{Number(p.price).toFixed(2)}</div>
                                                <div className="text-[10px] text-gray-300 line-through italic">{Number(p.mrp).toFixed(2)}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button onClick={() => handleToggleBestSeller(p.id)} className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${p.is_best_seller ? 'bg-orange-100 text-orange-600 border border-orange-200' : 'bg-gray-100 text-gray-400'}`}>
                                                    {p.is_best_seller ? '★ Bestseller' : 'Featured?'}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6 text-right space-x-1">
                                                <button onClick={() => { setEditingProduct(p); setPreviewImages(p.images?.length ? [...p.images] : []); setIsProductModalOpen(true); }} className="p-2 text-gray-300 hover:text-blue-500 transition-colors" title="Edit"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                                                <button onClick={() => handleDeleteProduct(p.id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors" title="Delete"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : activeTab === 'categories' ? (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">Category CMS</h2>
                            <button onClick={() => { setEditingCategory(null); setIsCategoryModalOpen(true); }} className="bg-[#7C3AED] text-white px-6 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-widest">+ New Category</button>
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
                                    {categories.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-8 py-20 text-center text-gray-400 font-medium italic text-sm">No categories yet. Create one to organize products.</td>
                                        </tr>
                                    ) : categories.map(c => (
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
                ) : (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">Upload History</h2>
                            <button onClick={fetchUploadHistory} className="text-[10px] font-black uppercase text-[#7C3AED] bg-violet-50 px-4 py-2 rounded-xl border border-violet-100 hover:bg-violet-100 transition-all">Refresh Logs</button>
                        </div>
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                    <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                                        <th className="px-8 py-5">Date & Filename</th>
                                        <th className="px-8 py-5">Total</th>
                                        <th className="px-8 py-5">Success</th>
                                        <th className="px-8 py-5">Rejected</th>
                                        <th className="px-8 py-5 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {uploadHistory.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-50/30 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="text-sm font-bold text-gray-800">{item.filename}</div>
                                                <div className="text-[9px] text-gray-400 font-mono italic">{new Date(item.created_at).toLocaleString()}</div>
                                            </td>
                                            <td className="px-8 py-6 text-sm font-black text-gray-900">{item.total_records}</td>
                                            <td className="px-8 py-6">
                                                <span className="text-[10px] font-black text-green-600 bg-violet-50 px-3 py-1 rounded-full border border-violet-100">{item.successful_records}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <button 
                                                    disabled={item.failed_records === 0}
                                                    onClick={() => setSelectedHistoryErrors(item.errors)}
                                                    className={`text-[10px] font-black px-3 py-1 rounded-full border transition-all ${
                                                        item.failed_records > 0 
                                                        ? 'text-red-600 bg-red-50 border-red-100 hover:bg-red-100' 
                                                        : 'text-gray-300 bg-gray-50 border-gray-50 cursor-default'
                                                    }`}
                                                >
                                                    {item.failed_records}
                                                </button>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <span className={`text-[9px] font-black uppercase tracking-widest ${item.failed_records === 0 ? 'text-green-500' : 'text-orange-500'}`}>
                                                    {item.failed_records === 0 ? '✓ Clean' : '⚠ with issues'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {uploadHistory.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-medium italic text-sm">No upload history found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* --- Modals --- */}
            {isProductModalOpen && (
                <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-gray-900/40 backdrop-blur-md overflow-y-auto">
                    <form onSubmit={handleSaveProduct} className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10 space-y-6 my-auto">
                        <div className="flex justify-between items-center">
                            <h3 className="text-2xl font-black text-gray-900">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                            <div className="flex items-center space-x-2">
                                <span className="text-[10px] font-bold text-gray-400 uppercase">Status</span>
                                <select name="status" defaultValue={editingProduct?.is_active ? 'active' : 'inactive'} className="bg-gray-50 border-none text-[10px] font-black uppercase text-[#7C3AED] rounded-lg px-2 py-1 outline-none">
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Product Title</label>
                                <input name="title" defaultValue={editingProduct?.title} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Subtitle / Short Info</label>
                                <input name="subtitle" defaultValue={editingProduct?.subtitle} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Price (AED)</label>
                                <input name="price" type="number" step="0.01" defaultValue={editingProduct?.price} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">MRP (Before Discount)</label>
                                <input name="mrp" type="number" step="0.01" defaultValue={editingProduct?.mrp} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Category</label>
                                <select name="category_id" defaultValue={editingProduct?.category_id} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm">
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Discount Text (e.g. -20%)</label>
                                <input name="discount" defaultValue={editingProduct?.discount} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Description</label>
                                <textarea name="description" defaultValue={editingProduct?.description} rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm resize-none" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Suitability</label>
                                <input name="suitability" defaultValue={editingProduct?.suitability} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Images (Multiple)</label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    {previewImages.map((url, i) => (
                                        <div key={i} className="relative w-16 h-16 bg-gray-50 rounded-lg border overflow-hidden">
                                            <img src={url.startsWith('/') ? getUploadsBaseUrl() + url : url} className="w-full h-full object-contain" alt="" />
                                            <button type="button" onClick={() => setPreviewImages(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-red-500 text-white p-0.5 rounded-bl-lg"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg></button>
                                        </div>
                                    ))}
                                    <label className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:border-[#7C3AED] transition-colors">
                                        <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                                        <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                                    </label>
                                </div>
                                {uploadingImages && <div className="text-[9px] font-bold text-[#7C3AED] animate-pulse uppercase tracking-widest">Uploading Assets...</div>}
                            </div>
                            <div className="col-span-2">
                                <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Features / Ingredients / How to Use (Separated by |)</label>
                                <div className="space-y-2">
                                    <input name="features" placeholder="Feature 1 | Feature 2 | Feature 3" defaultValue={editingProduct?.features?.join(' | ')} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                                    <input name="ingredients" placeholder="Ingredient 1 | Ingredient 2" defaultValue={editingProduct?.ingredients?.join(' | ')} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                                    <input name="how_to_use" placeholder="Step 1 | Step 2" defaultValue={editingProduct?.how_to_use?.join(' | ')} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:border-[#7C3AED] outline-none text-sm" />
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-3 pt-4">
                            <button type="submit" className="flex-1 bg-[#7C3AED] text-white py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest">Save Product</button>
                            <button type="button" onClick={() => { setIsProductModalOpen(false); setPreviewImages([]); }} className="px-8 text-gray-400 font-bold uppercase text-[10px]">Cancel</button>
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
                            <input name="name" defaultValue={editingCategory?.name} required className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-[#7C3AED]" />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase text-gray-400 mb-1 block">Status</label>
                            <select name="status" defaultValue={editingCategory?.status} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="flex space-x-3 pt-4">
                            <button type="submit" className="flex-1 bg-[#7C3AED] text-white py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest">Create Category</button>
                            <button type="button" onClick={() => setIsCategoryModalOpen(false)} className="px-6 text-gray-400 font-bold uppercase text-[10px]">Back</button>
                        </div>
                    </form>
                </div>
            )}

            {isBulkModalOpen && (
                <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-gray-900/40 backdrop-blur-md">
                    <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl p-10 space-y-8 animate-fadeIn">
                        <div className="text-center space-y-2">
                            <h3 className="text-3xl font-black text-gray-900">Bulk Onboarding</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Upload ZIP (Excel + Image Folder)</p>
                        </div>

                        {!bulkResults ? (
                            <form onSubmit={handleBulkUpload} className="space-y-6">
                                <label className="block border-4 border-dashed border-gray-100 rounded-3xl p-12 text-center hover:border-violet-100 transition-all cursor-pointer relative group">
                                    <input 
                                        type="file" 
                                        name="file" 
                                        accept=".zip" 
                                        required 
                                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                    />
                                    <div className="space-y-4 pointer-events-none">
                                        <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                            <svg className="w-8 h-8 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                                        </div>
                                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Drop ZIP or Click to Browse</div>
                                    </div>
                                </label>

                                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                                    <h4 className="text-[10px] font-black uppercase text-blue-600 mb-2 tracking-widest">Requirement Checklist:</h4>
                                    <ul className="text-[11px] text-blue-900/70 space-y-1.5 font-medium list-disc list-inside">
                                        <li>Excel file with <code className="bg-white px-1">id</code>, <code className="bg-white px-1">title</code>, <code className="bg-white px-1">price</code> etc.</li>
                                        <li>Folder with images named <code className="bg-white px-1">id-1.jpg</code>, <code className="bg-white px-1">id-2.jpg</code></li>
                                        <li>ZIP size should be under 50MB for optimal processing</li>
                                    </ul>
                                </div>

                                <div className="flex space-x-3">
                                    <button 
                                        disabled={uploading}
                                        type="submit" 
                                        className="flex-1 bg-[#7C3AED] text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-[#6D28D9] transition-all disabled:opacity-50"
                                    >
                                        {uploading ? 'Processing...' : 'Initialize Onboarding'}
                                    </button>
                                    <button 
                                        type="button" 
                                        onClick={() => setIsBulkModalOpen(false)}
                                        className="px-8 text-gray-400 font-bold uppercase text-[10px]"
                                    >
                                        Cancel
                                    </button>
                                </div>

                                {uploading && (
                                    <div className="space-y-4 pt-4 border-t border-gray-50">
                                        {uploadProgress && (
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-gray-400">
                                                    <span>Ingestion Progress</span>
                                                    <span>{Math.round((uploadProgress.current / uploadProgress.total) * 100)}%</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                                    <div 
                                                        className="h-full bg-[#7C3AED] transition-all duration-300" 
                                                        style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}
                                        <div className="bg-gray-900 rounded-2xl p-4 font-mono text-[9px] text-green-400 space-y-1">
                                            {uploadLog.map((log, i) => (
                                                <div key={i} className={i === 0 ? 'opacity-100' : 'opacity-40'}>
                                                    <span className="text-gray-500">[{log.phase}]</span> {log.message}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </form>
                        ) : (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-violet-50 p-6 rounded-3xl border border-violet-100 text-center">
                                        <div className="text-3xl font-black text-[#7C3AED]">{bulkResults.imported}</div>
                                        <div className="text-[9px] font-black uppercase text-green-600 tracking-widest">Successful</div>
                                    </div>
                                    <div className="bg-red-50 p-6 rounded-3xl border border-red-100 text-center">
                                        <div className="text-3xl font-black text-red-600">{bulkResults.failed}</div>
                                        <div className="text-[9px] font-black uppercase text-red-400 tracking-widest">Failed</div>
                                    </div>
                                </div>
                                
                                {bulkResults.errors.length > 0 && (
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-[10px] font-black uppercase text-red-500 tracking-widest">Error Report ({bulkResults.errors.length} Issues)</h4>
                                            <button 
                                                onClick={() => {
                                                    const content = bulkResults.errors.join('\n');
                                                    const blob = new Blob([content], { type: 'text/plain' });
                                                    const url = URL.createObjectURL(blob);
                                                    const a = document.createElement('a');
                                                    a.href = url;
                                                    a.download = `upload_errors_${Date.now()}.txt`;
                                                    a.click();
                                                }}
                                                className="text-[9px] font-bold text-blue-500 uppercase hover:underline"
                                            >
                                                Download log
                                            </button>
                                        </div>
                                        <div className="max-h-48 overflow-y-auto bg-red-50/50 rounded-2xl p-4 space-y-2 border border-red-100/50 scrollbar-hide">
                                            {bulkResults.errors.map((err: string, i: number) => (
                                                <div key={i} className="text-[10px] font-medium text-red-600 font-mono flex items-start space-x-2">
                                                    <span className="shrink-0">✖</span>
                                                    <span>{err}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-[9px] text-gray-400 font-medium italic">Tip: Fix these IDs in your Excel and re-upload. Existing products will just sync.</p>
                                    </div>
                                )}

                                <button 
                                    onClick={() => { setIsBulkModalOpen(false); setBulkResults(null); }}
                                    className="w-full bg-[#7C3AED] text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl"
                                >
                                    Finish & Sync
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {selectedHistoryErrors && (
                <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 bg-gray-900/40 backdrop-blur-md">
                    <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl p-10 space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Rejected Items Detail</h3>
                            <button onClick={() => setSelectedHistoryErrors(null)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="max-h-96 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                            {selectedHistoryErrors.map((err, i) => (
                                <div key={i} className="bg-red-50/50 p-4 rounded-2xl border border-red-100 flex items-start space-x-3">
                                    <div className="shrink-0 w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-[10px] font-black">!</div>
                                    <div className="text-xs font-medium text-red-700 leading-relaxed">{err}</div>
                                </div>
                            ))}
                        </div>
                        <button 
                            onClick={() => setSelectedHistoryErrors(null)}
                            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest shadow-lg"
                        >
                            Got it
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
