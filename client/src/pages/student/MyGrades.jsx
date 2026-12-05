
import { useEffect, useState } from 'react';

function MyGrades() {
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchGrades = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    'http://localhost:5000/api/grades/my',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải điểm.');
                }

                setGrades(
                    Array.isArray(data) ? data : data.grades || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchGrades();
    }, []);

    const getScore = (item) => {
        return item.score ?? item.grade ?? item.submission?.score ?? null;
    };

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Kết quả học tập</h1>
                <p>Theo dõi điểm số và nhận xét từ giảng viên.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải kết quả...</p>
            ) : grades.length === 0 ? (
                <p>Bạn chưa có kết quả được chấm.</p>
            ) : (
                <div className="manage-table-wrapper">
                    <table className="manage-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Bài tập</th>
                                <th>Khóa học</th>
                                <th>Điểm</th>
                                <th>Nhận xét</th>
                                <th>Ngày chấm</th>
                            </tr>
                        </thead>

                        <tbody>
                            {grades.map((item, index) => {
                                const score = getScore(item);

                                return (
                                    <tr key={item._id || index}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {item.assignment?.title ||
                                                item.title ||
                                                'Bài tập'}
                                        </td>
                                        <td>
                                            {item.course?.title ||
                                                item.assignment?.course?.title ||
                                                'Chưa cập nhật'}
                                        </td>
                                        <td>
                                            {score !== null
                                                ? `${score}/10`
                                                : 'Chưa có điểm'}
                                        </td>
                                        <td>
                                            {item.feedback ||
                                                item.comment ||
                                                item.submission?.feedback ||
                                                'Chưa có nhận xét'}
                                        </td>
                                        <td>
                                            {item.gradedAt
                                                ? new Date(item.gradedAt).toLocaleDateString('vi-VN')
                                                : 'Chưa cập nhật'}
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

export default MyGrades;
