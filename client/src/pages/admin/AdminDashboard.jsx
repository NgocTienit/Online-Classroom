
import { useEffect, useState } from 'react';

function AdminDashboard() {
    const [stats, setStats] = useState({
        users: 0,
        courses: 0,
        students: 0,
        teachers: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    'http://localhost:5000/api/admin/stats',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải thống kê.');
                }

                setStats({
                    users: data.users ?? 0,
                    courses: data.courses ?? 0,
                    students: data.students ?? 0,
                    teachers: data.teachers ?? 0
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
        { title: 'Tổng người dùng', value: stats.users, icon: '👥' },
        { title: 'Tổng khóa học', value: stats.courses, icon: '📚' },
        { title: 'Học viên', value: stats.students, icon: '🎓' },
        { title: 'Giảng viên', value: stats.teachers, icon: '👨‍🏫' }
    ];

    return (
        <div className="admin-dashboard">
            <div className="page-heading">
                <h1>Tổng quan quản trị</h1>
                <p>Chào mừng bạn đến với hệ thống quản lý Online Classroom.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải dữ liệu...</p>
            ) : (
                <div className="admin-stats-grid">
                    {cards.map((card) => (
                        <div className="admin-stat-card" key={card.title}>
                            <div className="admin-stat-icon">{card.icon}</div>
                            <div>
                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="admin-welcome">
                <h2>Chức năng quản trị</h2>
                <ul>
                    <li>Quản lý tài khoản học viên và giảng viên.</li>
                    <li>Quản lý các khóa học trên hệ thống.</li>
                    <li>Quản lý danh mục khóa học.</li>
                    <li>Theo dõi hoạt động của hệ thống.</li>
                </ul>
            </div>
        </div>
    );
}

export default AdminDashboard;
