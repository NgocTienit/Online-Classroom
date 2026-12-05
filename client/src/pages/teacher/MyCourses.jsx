
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function MyCourses() {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError('');

            const token = localStorage.getItem('token');
            const response = await fetch(
                'http://localhost:5000/api/teacher/courses',
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải khóa học.');
            }

            setCourses(Array.isArray(data) ? data : data.courses || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa khóa học này?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}`,
                {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Xóa khóa học thất bại.');
            }

            setCourses((prev) => prev.filter((course) => course._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    const filteredCourses = courses.filter((course) =>
        (course.title || course.name || '')
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Khóa học của tôi</h1>
                <p>Xem, chỉnh sửa và quản lý các khóa học bạn đã tạo.</p>
            </div>

            <div className="manage-toolbar">
                <input
                    placeholder="Tìm kiếm khóa học..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={fetchCourses}>Làm mới</button>
                <Link className="teacher-primary-link" to="/teacher/courses/create">
                    + Tạo khóa học
                </Link>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? <p>Đang tải khóa học...</p> : (
                <div className="teacher-course-grid">
                    {filteredCourses.length ? filteredCourses.map((course) => (
                        <article className="teacher-course-card" key={course._id}>
                            <img
                                src={course.thumbnail || '/images/banner.jpg'}
                                alt={course.title || course.name}
                            />
                            <div className="teacher-course-info">
                                <h3>{course.title || course.name}</h3>
                                <p>{course.description || 'Chưa có mô tả.'}</p>
                                <p>Học viên: {course.studentCount ?? 0}</p>
                                <div className="teacher-actions">
                                    <Link to={`/teacher/courses/${course._id}/edit`}>
                                        Chỉnh sửa
                                    </Link>
                                    <Link to={`/teacher/courses/${course._id}/lessons`}>
                                        Bài học
                                    </Link>
                                    <button onClick={() => handleDelete(course._id)}>
                                        Xóa
                                    </button>
                                </div>
                            </div>
                        </article>
                    )) : <p>Chưa có khóa học phù hợp.</p>}
                </div>
            )}
        </div>
    );
}

export default MyCourses;
