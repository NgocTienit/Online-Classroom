
import { Navigate, Outlet, useLocation } from 'react-router-dom';

function ProtectedRoute({
    user,
    allowedRoles = [],
    loading = false
}) {
    const location = useLocation();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Đang kiểm tra quyền truy cập...</p>
            </div>
        );
    }

    // Chưa đăng nhập
    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Kiểm tra vai trò người dùng
    const userRole = user.role?.toLowerCase();

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.map(role => role.toLowerCase()).includes(userRole)
    ) {
        return <Navigate to="/" replace />;
    }

    // Được phép truy cập
    return <Outlet />;
}

export default ProtectedRoute;
