
import { Outlet, Navigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

function StudentLayout() {
    const { user, logout, loading } = useAuth();

    if (loading) {
        return <div className="layout-loading">Đang tải dữ liệu...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role?.toLowerCase() !== 'student') {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="app-layout student-layout">
            <Navbar user={user} onLogout={logout} />

            <div className="layout-body">
                <Sidebar role="student" />

                <main className="layout-main">
                    <div className="layout-content">
                        <Outlet />
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    );
}

export default StudentLayout;
