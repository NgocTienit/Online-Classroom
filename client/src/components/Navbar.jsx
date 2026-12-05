
import { Link, NavLink } from 'react-router-dom';
import '../assets/styles/navbar.css';

function Navbar({ user, onLogout }) {
    const role = String(user?.role || '').toLowerCase();

    return (
        <header className="navbar">
            <div className="navbar-container">

                {/* LOGO VÀ TÊN WEBSITE */}
                <Link to="/" className="navbar-brand">
                    <span className="navbar-logo-icon">
                        🎓
                    </span>

                    <span>Online Classroom</span>
                </Link>

                {/* MENU ĐIỀU HƯỚNG */}
                <nav className="navbar-menu">

                    {user ? (
                        <>
                            {role === 'admin' && (
                                <NavLink to="/admin">
                                    Quản trị
                                </NavLink>
                            )}

                            {role === 'teacher' && (
                                <NavLink to="/teacher">
                                    Giảng dạy
                                </NavLink>
                            )}

                            {role === 'student' && (
                                <NavLink to="/student">
                                    Học tập
                                </NavLink>
                            )}

                            {/* THÔNG TIN NGƯỜI DÙNG */}
                            <span className="navbar-user">
                                Xin chào,{' '}
                                {user.name || user.fullName || user.email}
                            </span>

                            {/* ĐĂNG XUẤT */}
                            <button
                                type="button"
                                className="navbar-logout"
                                onClick={onLogout}
                            >
                                Đăng xuất
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login">
                                Đăng nhập
                            </NavLink>

                            <Link
                                to="/register"
                                className="navbar-register"
                            >
                                Đăng ký
                            </Link>
                        </>
                    )}

                </nav>

            </div>
        </header>
    );
}

export default Navbar;
