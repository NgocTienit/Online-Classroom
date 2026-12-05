
import { useEffect, useState } from 'react';

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');

            const token = localStorage.getItem('token');

            const response = await fetch(
                'http://localhost:5000/api/admin/users',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải người dùng.');
            }

            setUsers(Array.isArray(data) ? data : data.users || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleToggleStatus = async (user) => {
        const action = user.isActive === false ? 'mở khóa' : 'khóa';

        if (!window.confirm(`Bạn có chắc muốn ${action} tài khoản này?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/admin/users/${user._id}/status`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        isActive: user.isActive === false
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể thay đổi trạng thái.');
            }

            await fetchUsers();
        } catch (err) {
            setError(err.message);
        }
    };

    const filteredUsers = users.filter((user) => {
        const keyword = search.toLowerCase();

        const matchesSearch =
            (user.name || '').toLowerCase().includes(keyword) ||
            (user.email || '').toLowerCase().includes(keyword);

        const matchesRole =
            roleFilter === 'all' || user.role === roleFilter;

        return matchesSearch && matchesRole;
    });

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Quản lý người dùng</h1>
                <p>Xem và quản lý tài khoản trên hệ thống.</p>
            </div>

            <div className="manage-toolbar">
                <input
                    type="text"
                    placeholder="Tìm theo tên hoặc email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="all">Tất cả vai trò</option>
                    <option value="student">Học viên</option>
                    <option value="teacher">Giảng viên</option>
                    <option value="admin">Admin</option>
                </select>

                <button onClick={fetchUsers}>Làm mới</button>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <p>Đang tải danh sách người dùng...</p>
            ) : (
                <div className="manage-table-wrapper">
                    <table className="manage-table">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Họ và tên</th>
                                <th>Email</th>
                                <th>Vai trò</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user, index) => (
                                    <tr key={user._id}>
                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            {user.role === 'admin'
                                                ? 'Admin'
                                                : user.role === 'teacher'
                                                    ? 'Giảng viên'
                                                    : 'Học viên'}
                                        </td>
                                        <td>
                                            <span className={
                                                user.isActive === false
                                                    ? 'status-inactive'
                                                    : 'status-active'
                                            }>
                                                {user.isActive === false
                                                    ? 'Đã khóa'
                                                    : 'Đang hoạt động'}
                                            </span>
                                        </td>
                                        <td>
                                            {user.role !== 'admin' && (
                                                <button
                                                    className="status-button"
                                                    onClick={() => handleToggleStatus(user)}
                                                >
                                                    {user.isActive === false
                                                        ? 'Mở khóa'
                                                        : 'Khóa tài khoản'}
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        Không tìm thấy người dùng.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ManageUsers;
