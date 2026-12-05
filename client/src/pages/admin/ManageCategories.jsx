
import { useEffect, useState } from 'react';

function ManageCategories() {
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await fetch(
                'http://localhost:5000/api/categories'
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải danh mục.');
            }

            setCategories(
                Array.isArray(data) ? data : data.categories || []
            );
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        setError('');

        if (!categoryName.trim()) {
            setError('Vui lòng nhập tên danh mục.');
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                'http://localhost:5000/api/categories',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: categoryName.trim(),
                        description: description.trim()
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Thêm danh mục thất bại.');
            }

            setCategoryName('');
            setDescription('');

            await fetchCategories();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (categoryId) => {
        if (!window.confirm('Bạn có chắc muốn xóa danh mục này?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/categories/${categoryId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Xóa danh mục thất bại.');
            }

            setCategories((prev) =>
                prev.filter((category) => category._id !== categoryId)
            );
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Quản lý danh mục</h1>
                <p>Thêm và quản lý các danh mục khóa học.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="category-form" onSubmit={handleAdd}>
                <h2>Thêm danh mục mới</h2>

                <div className="form-group">
                    <label>Tên danh mục</label>
                    <input
                        type="text"
                        placeholder="Ví dụ: Lập trình Web"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Mô tả</label>
                    <textarea
                        rows="3"
                        placeholder="Nhập mô tả danh mục..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <button type="submit" className="add-button">
                    Thêm danh mục
                </button>
            </form>

            <div className="category-list">
                <h2>Danh sách danh mục</h2>

                {loading ? (
                    <p>Đang tải danh mục...</p>
                ) : categories.length > 0 ? (
                    <div className="manage-table-wrapper">
                        <table className="manage-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Tên danh mục</th>
                                    <th>Mô tả</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category, index) => (
                                    <tr key={category._id}>
                                        <td>{index + 1}</td>
                                        <td>{category.name}</td>
                                        <td>{category.description || 'Chưa có mô tả'}</td>
                                        <td>
                                            <button
                                                className="delete-button"
                                                onClick={() => handleDelete(category._id)}
                                            >
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p>Chưa có danh mục nào.</p>
                )}
            </div>
        </div>
    );
}

export default ManageCategories;
