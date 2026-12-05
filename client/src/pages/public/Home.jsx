
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../assets/styles/home.css';

function Home() {
    const { user } = useAuth();

    const role = String(user?.role || '').toLowerCase();

    const dashboardPath =
        role === 'admin'
            ? '/admin'
            : role === 'teacher'
                ? '/teacher'
                : '/student';

    const courses = [
        {
            title: 'Lập trình Web',
            category: 'CÔNG NGHỆ THÔNG TIN',
            description: 'Làm quen HTML, CSS, JavaScript và xây dựng website hiện đại.',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
            icon: '💻'
        },
        {
            title: 'Lập trình Python',
            category: 'LẬP TRÌNH',
            description: 'Học Python từ cơ bản đến nâng cao qua các bài thực hành.',
            image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800',
            icon: '🐍'
        },
        {
            title: 'Cơ sở dữ liệu',
            category: 'CÔNG NGHỆ THÔNG TIN',
            description: 'Tìm hiểu SQL, thiết kế và quản lý cơ sở dữ liệu.',
            image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
            icon: '🗄️'
        }
    ];

    const categories = [
        { icon: '💻', name: 'Lập trình Web', description: 'Thiết kế website' },
        { icon: '📱', name: 'Ứng dụng di động', description: 'Phát triển ứng dụng' },
        { icon: '🗄️', name: 'Cơ sở dữ liệu', description: 'Quản lý dữ liệu' },
        { icon: '🔐', name: 'An toàn thông tin', description: 'Bảo mật hệ thống' }
    ];

    return (
        <div className="home-page">

            {/* NAVBAR */}
            <header className="home-navbar">
                <div className="home-navbar-inner">

                    <Link to="/" className="home-logo">
                        <span className="home-logo-icon">🎓</span>
                        <span>Online Classroom</span>
                    </Link>

                    <nav className="home-nav-links">
                        <a href="#home">Trang chủ</a>
                        <a href="#categories">Danh mục</a>
                        <a href="#courses">Khóa học</a>
                        <a href="#about">Giới thiệu</a>
                    </nav>

                    <div className="home-nav-actions">
                        {user ? (
                            <Link to={dashboardPath} className="home-register-btn">
                                Vào hệ thống
                            </Link>
                        ) : (
                            <>
                                <Link to="/login" className="home-login-btn">
                                    Đăng nhập
                                </Link>
                                <Link to="/register" className="home-register-btn">
                                    Đăng ký
                                </Link>
                            </>
                        )}
                    </div>

                </div>
            </header>

            <main>

                {/* HERO */}
                <section className="home-hero" id="home">
                    <div className="home-hero-inner">

                        <div className="home-hero-content">
                            <span className="home-hero-label">
                                NỀN TẢNG HỌC TẬP TRỰC TUYẾN
                            </span>

                            <h1>
                                Khám phá tri thức.
                                <br />
                                <span>Phát triển tương lai.</span>
                            </h1>

                            <p>
                                Chào mừng bạn đến với Online Classroom.
                                Học tập mọi lúc, mọi nơi, tiếp cận kiến thức
                                mới và phát triển kỹ năng cùng những khóa học
                                trực tuyến hữu ích.
                            </p>

                            <div className="home-hero-buttons">
                                <a href="#courses" className="home-primary-btn">
                                    Khám phá khóa học →
                                </a>

                                {!user && (
                                    <Link to="/register" className="home-outline-btn">
                                        Bắt đầu học ngay
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="home-hero-visual">
                            <img
                                className="home-hero-image"
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
                                alt="Sinh viên học tập trực tuyến"
                            />

                            <div className="home-floating-card">
                                <span>📚</span>
                                <div>
                                    <strong>Học tập linh hoạt</strong>
                                    <small>Chủ động thời gian học</small>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* STATISTICS */}
                <section className="home-container">
                    <div className="home-stats">
                        <div className="home-stat-item">
                            <h3>24/7</h3>
                            <p>Học tập mọi lúc</p>
                        </div>

                        <div className="home-stat-item">
                            <h3>Online</h3>
                            <p>Truy cập mọi nơi</p>
                        </div>

                        <div className="home-stat-item">
                            <h3>3 vai trò</h3>
                            <p>Admin, Teacher, Student</p>
                        </div>
                    </div>
                </section>

                {/* CATEGORIES */}
                <section className="home-section" id="categories">
                    <div className="home-container">

                        <div className="home-section-heading">
                            <span>DANH MỤC HỌC TẬP</span>
                            <h2>Khám phá lĩnh vực yêu thích</h2>
                            <p>Lựa chọn chủ đề phù hợp với mục tiêu học tập của bạn.</p>
                        </div>

                        <div className="home-category-grid">
                            {categories.map((category, index) => (
                                <div className="home-category-card" key={index}>
                                    <div className="home-category-icon">
                                        {category.icon}
                                    </div>

                                    <h3>{category.name}</h3>
                                    <p>{category.description}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>

                {/* COURSES */}
                <section className="home-section home-courses-section" id="courses">
                    <div className="home-container">

                        <div className="home-section-heading">
                            <span>KHÓA HỌC NỔI BẬT</span>
                            <h2>Bắt đầu hành trình học tập</h2>
                            <p>Tham khảo những chủ đề học tập được giới thiệu trên hệ thống.</p>
                        </div>

                        <div className="home-course-grid">
                            {courses.map((course, index) => (
                                <article className="home-course-card" key={index}>
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="home-course-image"
                                        loading="lazy"
                                    />

                                    <div className="home-course-info">
                                        <span className="home-course-tag">
                                            {course.category}
                                        </span>

                                        <h3>{course.icon} {course.title}</h3>

                                        <p>{course.description}</p>

                                        <Link
                                            to={user ? dashboardPath : '/register'}
                                            className="home-course-link"
                                        >
                                            {user ? 'Vào hệ thống →' : 'Đăng ký để học →'}
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>

                    </div>
                </section>

                {/* BENEFITS */}
                <section className="home-section home-benefits" id="about">
                    <div className="home-container">

                        <div className="home-section-heading">
                            <span>VÌ SAO CHỌN CHÚNG TÔI?</span>
                            <h2>Học tập theo cách của bạn</h2>
                            <p>Một môi trường hỗ trợ việc dạy và học trực tuyến.</p>
                        </div>

                        <div className="home-benefit-grid">

                            <div className="home-benefit-card">
                                <div className="home-benefit-icon">🌐</div>
                                <h3>Học mọi lúc, mọi nơi</h3>
                                <p>
                                    Truy cập hệ thống trực tuyến và học tập
                                    thuận tiện trên các thiết bị có kết nối Internet.
                                </p>
                            </div>

                            <div className="home-benefit-card">
                                <div className="home-benefit-icon">👨‍🏫</div>
                                <h3>Quản lý lớp học dễ dàng</h3>
                                <p>
                                    Giảng viên có thể tạo khóa học, đăng tải
                                    bài học và quản lý bài tập của học viên.
                                </p>
                            </div>

                            <div className="home-benefit-card">
                                <div className="home-benefit-icon">📈</div>
                                <h3>Theo dõi tiến độ học tập</h3>
                                <p>
                                    Học viên có thể theo dõi khóa học,
                                    nộp bài tập và xem kết quả học tập.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* CALL TO ACTION */}
                <section className="home-container">
                    <div className="home-cta">
                        <h2>Sẵn sàng bắt đầu hành trình học tập?</h2>
                        <p>
                            Tham gia Online Classroom để khám phá
                            môi trường học tập trực tuyến.
                        </p>

                        <Link
                            to={user ? dashboardPath : '/register'}
                            className="home-primary-btn"
                        >
                            {user ? 'Vào hệ thống ngay' : 'Đăng ký tài khoản ngay →'}
                        </Link>
                    </div>
                </section>

            </main>

            {/* FOOTER */}
            <footer className="home-footer">
                <div className="home-container">

                    <div className="home-footer-grid">

                        <div>
                            <h3>🎓 Online Classroom</h3>
                            <p>
                                Nền tảng hỗ trợ giảng dạy và học tập trực tuyến,
                                kết nối giảng viên và học viên trong một môi trường
                                học tập tiện lợi.
                            </p>
                        </div>

                        <div>
                            <h3>Liên kết</h3>
                            <p><a href="#home">Trang chủ</a></p>
                            <p><a href="#categories">Danh mục</a></p>
                            <p><a href="#courses">Khóa học</a></p>
                        </div>

                        <div>
                            <h3>Tài khoản</h3>
                            <p><Link to="/login">Đăng nhập</Link></p>
                            <p><Link to="/register">Đăng ký</Link></p>
                        </div>

                    </div>

                    <div className="home-footer-bottom">
                        © {new Date().getFullYear()} Online Classroom. All rights reserved.
                    </div>

                </div>
            </footer>

        </div>
    );
}

export default Home;
