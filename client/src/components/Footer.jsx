
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-about">
                    <h3>Online Classroom</h3>
                    <p>
                        Hệ thống lớp học trực tuyến giúp giảng viên
                        và học viên kết nối, giảng dạy và học tập
                        mọi lúc, mọi nơi.
                    </p>
                </div>

                <div className="footer-links">
                    <h4>Liên kết</h4>
                    <Link to="/">Trang chủ</Link>
                    <Link to="/login">Đăng nhập</Link>
                    <Link to="/register">Đăng ký</Link>
                </div>

                <div className="footer-contact">
                    <h4>Thông tin</h4>
                    <p>Website: Online Classroom</p>
                    <p>Email: support@onlineclassroom.com</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Online Classroom.
                    All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
