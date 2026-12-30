// Vite bakes this in at build time, so set VITE_API_URL before building
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request(path, options) {
    const res = await fetch(`${API}${path}`, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
}

export const getPosts = () => request('/api/posts');

export const createPost = (post) =>
    request('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post)
    });
