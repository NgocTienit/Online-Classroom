
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function AssignmentList() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    'http://localhost:5000/api/assignments/my',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải bài tập.');
                }

                setAssignments(
                    Array.isArray(data) ? data : data.assignments || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []);

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Bài tập của tôi</h1>
                <p>Theo dõi các bài tập được giao trong khóa học.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải danh sách bài tập...</p>
            ) : assignments.length === 0 ? (
                <p>Hiện tại bạn chưa có bài tập nào.</p>
            ) : (
                <div className="manage-table-wrapper">
                    <table className="manage-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Tên bài tập</th>
                                <th>Khóa học</th>
                                <th>Hạn nộp</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>

                        <tbody>
                            {assignments.map((assignment, index) => {
                                const submitted = Boolean(
                                    assignment.submitted ||
                                    assignment.mySubmission ||
                                    assignment.submission
                                );

                                return (
                                    <tr key={assignment._id}>
                                        <td>{index + 1}</td>
                                        <td>{assignment.title}</td>
                                        <td>
                                            {assignment.course?.title ||
                                                assignment.course?.name ||
                                                'Chưa cập nhật'}
                                        </td>
                                        <td>
                                            {assignment.dueDate
                                                ? new Date(assignment.dueDate).toLocaleDateString('vi-VN')
                                                : 'Không có hạn'}
                                        </td>
                                        <td>
                                            <span className={
                                                submitted
                                                    ? 'status-active'
                                                    : 'status-inactive'
                                            }>
                                                {submitted ? 'Đã nộp' : 'Chưa nộp'}
                                            </span>
                                        </td>
                                        <td>
                                            <Link to={`/student/assignments/${assignment._id}/submit`}>
                                                {submitted ? 'Xem bài nộp' : 'Nộp bài'}
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default AssignmentList;
