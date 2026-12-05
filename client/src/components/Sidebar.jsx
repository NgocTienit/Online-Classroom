
import { NavLink } from 'react-router-dom';

function Sidebar({ role = 'student' }) {
    const normalizedRole = role.toLowerCase();

    const menus = {
        admin: [
            { title: 'Tổng quan', path: '/admin/dashboard', icon: '📊' },
            { title: 'Quản lý người dùng', path: '/admin/users', icon: '👥' },
            { title: 'Quản lý khóa học', path: '/admin/courses', icon: '📚' },
            { title: 'Danh mục khóa học', path: '/admin/categories', icon: '📂' }
        ],

        teacher: [
            { title: 'Tổng quan', path: '/teacher/dashboard', icon: '📊' },
            { title: 'Khóa học của tôi', path: '/teacher/courses', icon: '📚' },
            { title: 'Tạo khóa học', path: '/teacher/courses/create', icon: '➕' },
            { title: 'Quản lý bài giảng', path: '/teacher/lessons', icon: '📖' },
            { title: 'Quản lý bài tập', path: '/teacher/assignments', icon: '📝' },
            { title: 'Danh sách học viên', path: '/teacher/students', icon: '👨‍🎓' },
            { title: 'Chấm điểm', path: '/teacher/grades', icon: '📋' }
        ],

        student: [
            { title: 'Tổng quan', path: '/student/dashboard', icon: '📊' },
            { title: 'Khám phá khóa học', path: '/student/courses', icon: '🔍' },
            { title: 'Khóa học của tôi', path: '/student/my-courses', icon: '📚' },
            { title: 'Bài tập', path: '/student/assignments', icon: '📝' },
            { title: 'Kết quả học tập', path: '/student/grades', icon: '🎓' }
        ]
    };

    const selectedMenus = menus[normalizedRole] || menus.student;

    return (
        <aside className="sidebar">
            <div className="sidebar-title">
                {normalizedRole === 'admin' && 'Quản trị viên'}
                {normalizedRole === 'teacher' && 'Giảng viên'}
                {normalizedRole === 'student' && 'Học viên'}
            </div>

            <nav className="sidebar-menu">
                {selectedMenus.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? 'sidebar-link active' : 'sidebar-link'
                        }
                    >
                        <span>{item.icon}</span>
                        <span>{item.title}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;
