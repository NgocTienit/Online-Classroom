
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function MyCourses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyCourses = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    'http://localhost:5000/api/enrollments/my-courses',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải khóa học.');
                }

                setCourses(
                    Array.isArray(data)
                        ? data
                        : data.enrollments || data.courses || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMyCourses();
    }, []);

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Khóa học của tôi</h1>
                <p>Danh sách các khóa học bạn đã đăng ký tham gia.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải dữ liệu...</p>
            ) : courses.length === 0 ? (
                <div className="student-empty">
                    <h3>Bạn chưa đăng ký khóa học nào.</h3>
                    <Link to="/student/courses">Khám phá khóa học</Link>
                </div>
            ) : (
                <div className="course-grid">
                    {courses.map((item) => {
                        const course = item.course || item;

                        return (
                            <article className="student-course-card" key={course._id}>
                                <img
                                    src={course.thumbnail || '/images/banner.jpg'}
                                    alt={course.title || course.name}
                                />

                                <div>
                                    <h3>{course.title || course.name}</h3>
                                    <p>{course.description || 'Chưa có mô tả.'}</p>
                                    <p>
                                        Giảng viên: {course.teacher?.name || 'Chưa cập nhật'}
                                    </p>

                                    <Link to={`/student/courses/${course._id}`}>
                                        Tiếp tục học
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default MyCourses;
