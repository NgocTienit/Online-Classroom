
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateCourse() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        thumbnail: '',
        level: 'beginner'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/categories');
                const data = await response.json();

                if (response.ok) {
                    const list = Array.isArray(data) ? data : data.categories || [];
                    setCategories(list);
                    if (list.length) {
                        setFormData((prev) => ({
                            ...prev,
                            category: list[0]._id
                        }));
                    }
                }
            } catch {
                setError('Không thể tải danh mục khóa học.');
            }
        };

        fetchCategories();
    }, []);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.title.trim() || !formData.description.trim()) {
            setError('Vui lòng nhập tên và mô tả khóa học.');
            return;
        }

        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const response = await fetch('http://localhost:5000/api/teacher/courses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Tạo khóa học thất bại.');
            }

            alert('Tạo khóa học thành công!');
            navigate('/teacher/courses');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="teacher-form-page">
            <div className="page-heading">
                <h1>Tạo khóa học</h1>
                <p>Nhập thông tin để tạo khóa học mới.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="teacher-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Tên khóa học *</label>
                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Ví dụ: Lập trình ReactJS"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Mô tả khóa học *</label>
                    <textarea
                        name="description"
                        rows="5"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Giới thiệu nội dung khóa học..."
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Danh mục</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="">Chọn danh mục</option>
                        {categories.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Đường dẫn ảnh đại diện</label>
                    <input
                        name="thumbnail"
                        value={formData.thumbnail}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="form-group">
                    <label>Trình độ</label>
                    <select
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                    >
                        <option value="beginner">Cơ bản</option>
                        <option value="intermediate">Trung cấp</option>
                        <option value="advanced">Nâng cao</option>
                    </select>
                </div>

                <div className="teacher-form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? 'Đang tạo...' : 'Tạo khóa học'}
                    </button>
                    <button type="button" className="secondary-button"
                        onClick={() => navigate('/teacher/courses')}>
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateCourse;
