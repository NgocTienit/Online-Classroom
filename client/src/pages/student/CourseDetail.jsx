
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function CourseDetail() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [enrolled, setEnrolled] = useState(false);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `http://localhost:5000/api/courses/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không tìm thấy khóa học.');
                }

                const courseData = data.course || data;
                setCourse(courseData);
                setLessons(courseData.lessons || []);
                setEnrolled(Boolean(data.enrolled || courseData.isEnrolled));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    const handleEnroll = async () => {
        try {
            setActionLoading(true);
            setError('');

            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/enrollments/${id}`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Đăng ký khóa học thất bại.');
            }

            setEnrolled(true);
            alert('Đăng ký khóa học thành công!');
        } catch (err) {
            setError(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) return <p>Đang tải chi tiết khóa học...</p>;

    if (error && !course) {
        return <div className="auth-error">{error}</div>;
    }

    if (!course) return <p>Không tìm thấy khóa học.</p>;

    return (
        <div className="course-detail-page">
            <div className="page-heading">
                <h1>{course.title || course.name}</h1>
                <p>{course.description || 'Thông tin chi tiết khóa học.'}</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <img
                className="course-detail-image"
                src={course.thumbnail || '/images/banner.jpg'}
                alt={course.title || course.name}
            />

            <div className="course-detail-info">
                <p>
                    <strong>Giảng viên:</strong>{' '}
                    {course.teacher?.name || course.instructor?.name || 'Chưa cập nhật'}
                </p>
                <p>
                    <strong>Danh mục:</strong>{' '}
                    {course.category?.name || course.category || 'Chưa phân loại'}
                </p>
                <p>
                    <strong>Số bài học:</strong> {lessons.length}
                </p>
            </div>

            {!enrolled ? (
                <button
                    type="button"
                    className="add-button"
                    onClick={handleEnroll}
                    disabled={actionLoading}
                >
                    {actionLoading ? 'Đang đăng ký...' : 'Đăng ký khóa học'}
                </button>
            ) : (
                <div className="status-active">Bạn đã đăng ký khóa học này</div>
            )}

            <section className="student-section">
                <h2>Nội dung khóa học</h2>

                {lessons.length === 0 ? (
                    <p>Khóa học chưa có bài học.</p>
                ) : (
                    <div className="lesson-list">
                        {lessons.map((lesson, index) => (
                            <div className="lesson-list-item" key={lesson._id}>
                                <span>Bài {index + 1}: {lesson.title}</span>

                                {enrolled ? (
                                    <Link to={`/student/lessons/${lesson._id}`}>
                                        Xem bài học
                                    </Link>
                                ) : (
                                    <span>Đăng ký để xem</span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default CourseDetail;
