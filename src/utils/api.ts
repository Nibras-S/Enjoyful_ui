const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/** Base URL for uploads (no /api suffix). Use for image src when path is /uploads/... */
export const getUploadsBaseUrl = () => API_URL.replace(/\/api\/?$/, '') || 'http://localhost:5000';

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('admin_token');
    
    const headers: any = {
        ...options.headers,
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };

    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};
