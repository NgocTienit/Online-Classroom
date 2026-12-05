
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditCourse() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        thumbnail: '',
        level: 'beginner'
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');

                const [courseResponse, categoryResponse] = await Promise.all([
                    fetch(`http://localhost:5000/api/teacher/courses/${id}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    fetch('http://localhost:5000/api/categories')
                ]);

                const courseData = await courseResponse.json();
                const categoryData = await categoryResponse.json();

                if (!courseResponse.ok) {
                    throw new Error(courseData.message || 'Không tìm thấy khóa học.');
                }

                const course = courseData.course || courseData;

                setFormData({
                    title: course.title || '',
                    description: course.description || '',
                    category: course.category?._id || course.category || '',
                    thumbnail: course.thumbnail || '',
                    level: course.level || 'beginner'
                });

                setCategories(
                    Array.isArray(categoryData)
                        ? categoryData
                        : categoryData.categories || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Cập nhật khóa học thất bại.');
            }

            alert('Cập nhật khóa học thành công!');
            navigate('/teacher/courses');
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p>Đang tải thông tin khóa học...</p>;

    return (
        <div className="teacher-form-page">
            <div className="page-heading">
                <h1>Chỉnh sửa khóa học</h1>
                <p>Cập nhật thông tin khóa học của bạn.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="teacher-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Tên khóa học</label>
                    <input name="title" value={formData.title}
                        onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Mô tả</label>
                    <textarea name="description" rows="5"
                        value={formData.description}
                        onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Danh mục</label>
                    <select name="category" value={formData.category}
                        onChange={handleChange}>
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
                    <input name="thumbnail" value={formData.thumbnail}
                        onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label>Trình độ</label>
                    <select name="level" value={formData.level}
                        onChange={handleChange}>
                        <option value="beginner">Cơ bản</option>
                        <option value="intermediate">Trung cấp</option>
                        <option value="advanced">Nâng cao</option>
                    </select>
                </div>

                <div className="teacher-form-actions">
                    <button type="submit" disabled={saving}>
                        {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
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

export default EditCourse;
