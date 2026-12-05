
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function StudentList() {
    const { id } = useParams();
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(
                    `http://localhost:5000/api/teacher/courses/${id}/students`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải danh sách học viên.');
                }

                setStudents(Array.isArray(data) ? data : data.students || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, [id]);

    const filteredStudents = students.filter((student) => {
        const name = student.name || student.user?.name || '';
        const email = student.email || student.user?.email || '';
        return `${name} ${email}`.toLowerCase().includes(search.toLowerCase());
    });

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Danh sách học viên</h1>
                <p>Xem những học viên đã đăng ký khóa học.</p>
            </div>

            <div className="manage-toolbar">
                <input
                    placeholder="Tìm theo tên hoặc email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? <p>Đang tải danh sách...</p> : (
                <div className="manage-table-wrapper">
                    <table className="manage-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Họ và tên</th>
                                <th>Email</th>
                                <th>Ngày đăng ký</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.length ? filteredStudents.map((student, index) => {
                                const user = student.user || student;
                                return (
                                    <tr key={student._id || user._id}>
                                        <td>{index + 1}</td>
                                        <td>{user.name || 'Chưa cập nhật'}</td>
                                        <td>{user.email || 'Chưa cập nhật'}</td>
                                        <td>{student.createdAt
                                            ? new Date(student.createdAt).toLocaleDateString('vi-VN')
                                            : '—'}</td>
                                    </tr>
                                );
                            }) : (
                                <tr><td colSpan="4">Chưa có học viên nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default StudentList;
