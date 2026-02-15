import React, { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function Admin() {
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchContent();
    }, []);

    const fetchContent = async () => {
        try {
            const response = await api.get('/api/content');
            setContent(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching content:', error);
            setLoading(false);
        }
    };

    const handleChange = (id, value) => {
        setContent(content.map(item => item.id === id ? { ...item, value } : item));
    };

    const handleSave = async (item) => {
        try {
            await api.post('/api/content', { section: item.section, value: item.value });
            alert('Updated successfully');
        } catch (error) {
            alert('Update failed');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="admin-dashboard">
            <header>
                <h1>Admin Dashboard</h1>
                <button onClick={() => {
                    localStorage.removeItem('token');
                    navigate('/login');
                }}>Logout</button>
            </header>

            <div className="content-editor">
                <h2>Edit Website Content</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Section</th>
                            <th>Content</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {content.map(item => (
                            <tr key={item.id}>
                                <td>{item.section.split('_').join(' ').toUpperCase()}</td>
                                <td>
                                    <textarea
                                        value={item.value}
                                        onChange={(e) => handleChange(item.id, e.target.value)}
                                        rows="3"
                                    />
                                </td>
                                <td>
                                    <button onClick={() => handleSave(item)}>Save</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Admin;
