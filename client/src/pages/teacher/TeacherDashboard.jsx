
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function TeacherDashboard() {
    const [stats, setStats] = useState({
        courses: 0,
        students: 0,
        assignments: 0,
        pending: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(
                    'http://localhost:5000/api/teacher/stats',
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải thống kê.');
                }

                setStats({
                    courses: data.courses ?? 0,
                    students: data.students ?? 0,
                    assignments: data.assignments ?? 0,
                    pending: data.pending ?? 0
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const cards = [
        { title: 'Khóa học của tôi', value: stats.courses, icon: '📚' },
        { title: 'Tổng học viên', value: stats.students, icon: '🎓' },
        { title: 'Bài tập', value: stats.assignments, icon: '📝' },
        { title: 'Bài cần chấm', value: stats.pending, icon: '📋' }
    ];

    return (
        <div className="teacher-dashboard">
            <div className="page-heading">
                <h1>Tổng quan giảng viên</h1>
                <p>Quản lý khóa học và theo dõi tình hình học tập của học viên.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải dữ liệu...</p>
            ) : (
                <div className="admin-stats-grid">
                    {cards.map((card) => (
                        <div className="admin-stat-card" key={card.title}>
                            <span className="admin-stat-icon">{card.icon}</span>
                            <div>
                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="admin-welcome">
                <h2>Quản lý giảng dạy</h2>
                <ul>
                    <li><Link to="/teacher/courses">Xem các khóa học của tôi</Link></li>
                    <li><Link to="/teacher/courses/create">Tạo khóa học mới</Link></li>
                    <li><Link to="/teacher/assignments">Quản lý bài tập</Link></li>
                    <li><Link to="/teacher/grades">Chấm điểm bài tập</Link></li>
                </ul>
            </div>
        </div>
    );
}

export default TeacherDashboard;
