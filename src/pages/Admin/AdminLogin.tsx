import React, { useState } from 'react';

interface Props {
    onLogin: () => void;
    onCancel: () => void;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const AdminLogin: React.FC<Props> = ({ onLogin, onCancel }) => {
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const email = formData.get('email');
        const password = formData.get('password');

        try {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.success) {
                localStorage.setItem('admin_token', data.token);
                onLogin();
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Connection failed. Please check backend.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f0f9f4] p-6">
            <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl p-12 space-y-8 animate-fadeIn">
                <div className="text-center space-y-4">
                    <span className="text-3xl font-black text-[#006d3e] tracking-tighter uppercase italic block">Enjoyful Life</span>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tighter">Admin Portal</h1>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Authorized UAE Staff Only</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <input
                            name="email"
                            type="email"
                            placeholder="Admin Email"
                            defaultValue="admin@enjoyfullife.ae"
                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-[#006d3e] transition-all text-sm font-medium"
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder="Security Key"
                            className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-[#006d3e] transition-all text-sm font-medium"
                        />
                    </div>
                    {error && <p className="text-red-500 text-[10px] font-black uppercase text-center">{error}</p>}
                    <button 
    disabled={loading}
    className="w-full bg-[#006d3e] text-white py-5 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-[#004d2e] transition-all disabled:opacity-50"
>
    {loading ? 'Verifying...' : 'Secure Entry'}
</button>
                    <button type="button" onClick={onCancel} className="w-full text-gray-400 font-bold uppercase text-[9px] tracking-widest hover:text-gray-900">
                        Return to Public Store
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
