import React, { useState } from 'react';
import { apiFetch } from '@/utils/api';

interface Props {
    onLogin: () => void;
    onCancel: () => void;
}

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
            const data = await apiFetch('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            if (data.token) {
                localStorage.setItem('admin_token', data.token);
                onLogin();
            }
        } catch (err: any) {
            setError(err.message || 'Invalid credentials for UAE Portal');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f0f9f4] p-6">
            <div className="w-full max-w-md bg-white rounded-[3rem] shadow-2xl p-12 space-y-8 animate-fadeIn">
                <div className="text-center space-y-4">
                    <img src="https://mothersparsh.com/cdn/shop/files/Mother_Sparsh_Logo_400x400.png?v=1614332021" className="h-16 mx-auto" alt="Mother Sparsh" />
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
                        {loading ? 'Authenticating...' : 'Secure Entry'}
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
