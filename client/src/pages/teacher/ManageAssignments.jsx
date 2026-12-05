
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function ManageAssignments() {
    const { id } = useParams();
    const [assignments, setAssignments] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: '',
        maxScore: 10
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchAssignments = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}/assignments`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải bài tập.');
            }

            setAssignments(Array.isArray(data) ? data : data.assignments || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAssignments();
    }, [id]);

    const handleAdd = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/courses/${id}/assignments`,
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
                throw new Error(data.message || 'Tạo bài tập thất bại.');
            }

            setFormData({ title: '', description: '', dueDate: '', maxScore: 10 });
            await fetchAssignments();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (assignmentId) => {
        if (!window.confirm('Bạn có chắc muốn xóa bài tập này?')) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/assignments/${assignmentId}`,
                {
                    method: 'DELETE',
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Xóa bài tập thất bại.');
            }

            setAssignments((prev) =>
                prev.filter((item) => item._id !== assignmentId)
            );
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Quản lý bài tập</h1>
                <p>Tạo bài tập và thiết lập hạn nộp cho học viên.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="teacher-form" onSubmit={handleAdd}>
                <h2>Tạo bài tập mới</h2>

                <div className="form-group">
                    <label>Tên bài tập</label>
                    <input value={formData.title} required
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                </div>

                <div className="form-group">
                    <label>Mô tả bài tập</label>
                    <textarea rows="4" value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                </div>

                <div className="form-group">
                    <label>Hạn nộp</label>
                    <input type="datetime-local" value={formData.dueDate}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
                </div>

                <div className="form-group">
                    <label>Điểm tối đa</label>
                    <input type="number" min="1" value={formData.maxScore}
                        onChange={(e) => setFormData({ ...formData, maxScore: Number(e.target.value) })} />
                </div>

                <button type="submit">Tạo bài tập</button>
            </form>

            <div className="category-list">
                <h2>Danh sách bài tập</h2>

                {loading ? <p>Đang tải...</p> : assignments.length ? (
                    <div className="manage-table-wrapper">
                        <table className="manage-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Tên bài tập</th>
                                    <th>Hạn nộp</th>
                                    <th>Điểm tối đa</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assignments.map((item, index) => (
                                    <tr key={item._id}>
                                        <td>{index + 1}</td>
                                        <td>{item.title}</td>
                                        <td>{item.dueDate
                                            ? new Date(item.dueDate).toLocaleString('vi-VN')
                                            : 'Chưa đặt hạn'}</td>
                                        <td>{item.maxScore ?? 10}</td>
                                        <td>
                                            <button className="delete-button"
                                                onClick={() => handleDelete(item._id)}>
                                                Xóa
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : <p>Chưa có bài tập nào.</p>}
            </div>
        </div>
    );
}

export default ManageAssignments;
