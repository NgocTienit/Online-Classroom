
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function ManageLessons() {
    const { id } = useParams();
    const [lessons, setLessons] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        videoUrl: '',
        materialUrl: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchLessons = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}/lessons`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải bài học.');
            }

            setLessons(Array.isArray(data) ? data : data.lessons || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLessons();
    }, [id]);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.title.trim()) {
            setError('Vui lòng nhập tên bài học.');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}/lessons`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Thêm bài học thất bại.');
            }

            setFormData({ title: '', content: '', videoUrl: '', materialUrl: '' });
            await fetchLessons();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (lessonId) => {
        if (!window.confirm('Bạn có chắc muốn xóa bài học này?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/lessons/${lessonId}`,
                {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Xóa bài học thất bại.');
            }

            setLessons((prev) => prev.filter((lesson) => lesson._id !== lessonId));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Quản lý bài học</h1>
                <p>Thêm tài liệu và nội dung cho khóa học.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="teacher-form" onSubmit={handleAdd}>
                <h2>Thêm bài học mới</h2>

                <div className="form-group">
                    <label>Tên bài học</label>
                    <input name="title" value={formData.title}
                        onChange={handleChange} placeholder="Nhập tên bài học" required />
                </div>

                <div className="form-group">
                    <label>Nội dung bài học</label>
                    <textarea name="content" rows="4" value={formData.content}
                        onChange={handleChange} placeholder="Nhập nội dung bài học..." />
                </div>

                <div className="form-group">
                    <label>Đường dẫn video</label>
                    <input name="videoUrl" value={formData.videoUrl}
                        onChange={handleChange} placeholder="https://..." />
                </div>

                <div className="form-group">
                    <label>Đường dẫn tài liệu</label>
                    <input name="materialUrl" value={formData.materialUrl}
                        onChange={handleChange} placeholder="https://..." />
                </div>

                <button type="submit">Thêm bài học</button>
            </form>

            <div className="category-list">
                <h2>Danh sách bài học</h2>

                {loading ? <p>Đang tải...</p> : lessons.length ? (
                    lessons.map((lesson, index) => (
                        <div className="lesson-row" key={lesson._id}>
                            <div>
                                <strong>{index + 1}. {lesson.title}</strong>
                                <p>{lesson.content || 'Chưa có nội dung'}</p>
                                {lesson.videoUrl && (
                                    <a href={lesson.videoUrl} target="_blank"
                                        rel="noreferrer">Xem video</a>
                                )}
                                {lesson.materialUrl && (
                                    <a href={lesson.materialUrl} target="_blank"
                                        rel="noreferrer">Tài liệu</a>
                                )}
                            </div>
                            <button className="delete-button"
                                onClick={() => handleDelete(lesson._id)}>
                                Xóa
                            </button>
                        </div>
                    ))
                ) : <p>Khóa học chưa có bài học nào.</p>}
            </div>
        </div>
    );
}

export default ManageLessons;
