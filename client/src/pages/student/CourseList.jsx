
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function CourseList() {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await fetch('http://localhost:5000/api/courses');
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

    const filteredCourses = courses.filter((course) => {
        const title = course.title || course.name || '';
        const description = course.description || '';

        return `${title} ${description}`
            .toLowerCase()
            .includes(search.toLowerCase());
    });

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Khám phá khóa học</h1>
                <p>Tìm kiếm và lựa chọn khóa học phù hợp với bạn.</p>
            </div>

            <div className="manage-toolbar">
                <input
                    type="search"
                    placeholder="Nhập tên khóa học cần tìm..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="button" onClick={fetchCourses}>Làm mới</button>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải danh sách khóa học...</p>
            ) : filteredCourses.length === 0 ? (
                <p>Không tìm thấy khóa học phù hợp.</p>
            ) : (
                <div className="course-grid">
                    {filteredCourses.map((course) => (
                        <article className="student-course-card" key={course._id}>
                            <img
                                src={course.thumbnail || '/images/banner.jpg'}
                                alt={course.title || course.name}
                            />

                            <div>
                                <h3>{course.title || course.name}</h3>
                                <p>{course.description || 'Chưa có mô tả khóa học.'}</p>

                                <p>
                                    Giảng viên:{' '}
                                    {course.teacher?.name ||
                                        course.instructor?.name ||
                                        'Chưa cập nhật'}
                                </p>

                                <Link to={`/student/courses/${course._id}`}>
                                    Xem chi tiết
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CourseList;
