
import { useEffect, useState } from 'react';

function ManageCourses() {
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
                'http://localhost:5000/api/admin/courses',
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

    const handleDelete = async (courseId) => {
        if (!window.confirm('Bạn có chắc muốn xóa khóa học này?')) {
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/admin/courses/${courseId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Xóa khóa học thất bại.');
            }

            setCourses((prev) =>
                prev.filter((course) => course._id !== courseId)
            );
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
                <h1>Quản lý khóa học</h1>
                <p>Theo dõi và quản lý các khóa học trên hệ thống.</p>
            </div>

            <div className="manage-toolbar">
                <input
                    type="text"
                    placeholder="Tìm kiếm khóa học..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button onClick={fetchCourses}>Làm mới</button>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải khóa học...</p>
            ) : (
                <div className="manage-table-wrapper">
                    <table className="manage-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Tên khóa học</th>
                                <th>Giảng viên</th>
                                <th>Danh mục</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCourses.length > 0 ? (
                                filteredCourses.map((course, index) => (
                                    <tr key={course._id}>
                                        <td>{index + 1}</td>
                                        <td>{course.title || course.name}</td>
                                        <td>
                                            {course.teacher?.name ||
                                                course.instructor?.name ||
                                                'Chưa cập nhật'}
                                        </td>
                                        <td>
                                            {course.category?.name ||
                                                course.category ||
                                                'Chưa phân loại'}
                                        </td>
                                        <td>
                                            <button
                                                className="delete-button"
                                                onClick={() => handleDelete(course._id)}
                                            >
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">
                                        Không tìm thấy khóa học.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ManageCourses;
