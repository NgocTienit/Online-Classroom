
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email.trim() || !formData.password) {
            setError('Vui lòng nhập email và mật khẩu.');
            return;
        }

        try {
            setLoading(true);

            // Đăng nhập thông qua AuthContext
            const user = await login(
                formData.email.trim(),
                formData.password
            );

            // Chuẩn hóa quyền tài khoản
            const role = String(user.role || '').toLowerCase().trim();

            if (role === 'admin') {
                navigate('/admin', { replace: true });
            } else if (role === 'teacher') {
                navigate('/teacher', { replace: true });
            } else if (role === 'student') {
                navigate('/student', { replace: true });
            } else {
                setError('Tài khoản chưa được phân quyền hợp lệ.');
            }

        } catch (err) {
            setError(
                err.message || 'Đăng nhập thất bại. Vui lòng thử lại.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-header">
                    <img
                        src="/images/logo.png"
                        alt="Online Classroom"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />

                    <h1>Chào mừng trở lại!</h1>
                    <p>Đăng nhập vào hệ thống Online Classroom</p>
                </div>

                {error && (
                    <div className="auth-error" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Địa chỉ email</label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="example@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Mật khẩu</label>

                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Nhập mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Ẩn' : 'Hiện'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                    </button>
                </form>

                <div className="auth-switch">
                    <span>Chưa có tài khoản?</span>
                    <Link to="/register"> Đăng ký ngay</Link>
                </div>

                <div className="auth-back">
                    <Link to="/">← Quay lại trang chủ</Link>
                </div>

            </div>
        </div>
    );
}

export default Login;
