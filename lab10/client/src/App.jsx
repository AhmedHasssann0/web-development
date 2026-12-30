import { useEffect, useState } from 'react';
import { createPost, getPosts } from './api.js';

export default function App() {
    const [posts, setPosts] = useState([]);
    const [name, setName] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        getPosts().then(setPosts).catch((err) => setError(err.message));
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const post = await createPost({ name, content });
            setPosts((current) => [post, ...current]);
            setName('');
            setContent('');
            setError('');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <main>
            <h1>Posts</h1>
            <form onSubmit={handleSubmit}>
                <label>
                    Name
                    <input value={name} onChange={(e) => setName(e.target.value)} required />
                </label>
                <label>
                    Content
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} required />
                </label>
                <button>Add post</button>
            </form>
            {error && <p role="alert">{error}</p>}
            <ul>
                {posts.map((post) => (
                    <li key={post._id}>
                        <strong>{post.name}</strong>
                        <p>{post.content}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
}
