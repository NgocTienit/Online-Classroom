
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../assets/styles/student-dashboard.css';

function StudentDashboard() {
    const [stats, setStats] = useState({
        courses: 0,
        assignments: 0,
        grades: 0
    });

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token');

                if (!token) {
                    throw new Error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
                }

                const headers = {
                    Authorization: `Bearer ${token}`
                };

                const [courseResponse, assignmentResponse, gradeResponse] =
                    await Promise.all([
                        fetch('http://localhost:5000/api/enrollments/my-courses', {
                            headers
                        }),
                        fetch('http://localhost:5000/api/assignments/my', {
                            headers
                        }),
                        fetch('http://localhost:5000/api/submissions/grades/my', {
                            headers
                        })
                    ]);

                const readResponse = async (response) => {
                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            data.message || `Lỗi API: ${response.status}`
                        );
                    }

                    return data;
                };

                const [courseData, assignmentData, gradeData] =
                    await Promise.all([
                        readResponse(courseResponse),
                        readResponse(assignmentResponse),
                        readResponse(gradeResponse)
                    ]);

                const myCourses = Array.isArray(courseData)
                    ? courseData
                    : courseData.enrollments || courseData.courses || [];

                const assignments = Array.isArray(assignmentData)
                    ? assignmentData
                    : assignmentData.assignments || [];

                const grades = Array.isArray(gradeData)
                    ? gradeData
                    : gradeData.grades || [];

                setCourses(myCourses.slice(0, 4));

                setStats({
                    courses: myCourses.length,
                    assignments: assignments.length,
                    grades: grades.length
                });

                setError('');
            } catch (err) {
                console.error('Lỗi tải Student Dashboard:', err);
                setError(err.message || 'Không thể tải dữ liệu.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    return (
        <div className="student-dashboard">
            <div className="student-page-heading">
                <div>
                    <h1>Tổng quan học viên</h1>
                    <p>Chào mừng bạn đến với hệ thống Online Classroom.</p>
                </div>
            </div>

            {error && (
                <div className="student-error">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="student-loading">
                    Đang tải dữ liệu...
                </div>
            ) : (
                <>
                    <div className="student-stats-grid">
                        <div className="student-stat-card">
                            <div className="student-stat-icon">📚</div>
                            <div>
                                <p>Khóa học của tôi</p>
                                <h2>{stats.courses}</h2>
                            </div>
                        </div>

                        <div className="student-stat-card">
                            <div className="student-stat-icon">📝</div>
                            <div>
                                <p>Bài tập</p>
                                <h2>{stats.assignments}</h2>
                            </div>
                        </div>

                        <div className="student-stat-card">
                            <div className="student-stat-icon">🏆</div>
                            <div>
                                <p>Kết quả đã chấm</p>
                                <h2>{stats.grades}</h2>
                            </div>
                        </div>
                    </div>

                    <section className="student-section">
                        <div className="student-section-heading">
                            <h2>Khóa học gần đây</h2>
                            <Link to="/student/my-courses">
                                Xem tất cả →
                            </Link>
                        </div>

                        {courses.length === 0 ? (
                            <div className="student-empty">
                                <div className="student-empty-icon">📚</div>
                                <h3>Bạn chưa tham gia khóa học nào</h3>
                                <p>
                                    Hãy khám phá các khóa học để bắt đầu hành trình học tập.
                                </p>
                                <Link
                                    to="/student/courses"
                                    className="student-primary-button"
                                >
                                    Khám phá khóa học
                                </Link>
                            </div>
                        ) : (
                            <div className="student-course-grid">
                                {courses.map((item, index) => {
                                    const course = item.course || item;
                                    const courseId = course._id;

                                    return (
                                        <div
                                            className="student-course-card"
                                            key={courseId || index}
                                        >
                                            <img
                                                src={
                                                    course.thumbnail ||
                                                    '/images/banner.jpg'
                                                }
                                                alt={course.title || course.name || 'Khóa học'}
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />

                                            <div className="student-course-info">
                                                <h3>
                                                    {course.title || course.name || 'Khóa học'}
                                                </h3>

                                                <p>
                                                    {course.description || 'Chưa có mô tả cho khóa học này.'}
                                                </p>

                                                {courseId && (
                                                    <Link to={`/student/courses/${courseId}`}>
                                                        Xem khóa học →
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>

                    <section className="student-quick-section">
                        <h2>Truy cập nhanh</h2>

                        <div className="student-quick-links">
                            <Link to="/student/courses">
                                <span>🔎</span>
                                <span>Khám phá khóa học</span>
                            </Link>

                            <Link to="/student/assignments">
                                <span>📝</span>
                                <span>Bài tập của tôi</span>
                            </Link>

                            <Link to="/student/grades">
                                <span>🏆</span>
                                <span>Kết quả học tập</span>
                            </Link>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}

export default StudentDashboard;
