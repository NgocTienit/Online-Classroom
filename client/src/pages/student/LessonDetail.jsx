
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function LessonDetail() {
    const { id } = useParams();

    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchLesson = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `http://localhost:5000/api/lessons/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải bài học.');
                }

                setLesson(data.lesson || data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [id]);

    if (loading) return <p>Đang tải nội dung bài học...</p>;

    if (error) return <div className="auth-error">{error}</div>;

    if (!lesson) return <p>Không tìm thấy bài học.</p>;

    return (
        <div className="lesson-detail-page">
            <div className="page-heading">
                <h1>{lesson.title}</h1>
                <p>{lesson.description || 'Nội dung bài học trực tuyến.'}</p>
            </div>

            <div className="lesson-content">
                {lesson.videoUrl && (
                    <div className="lesson-video">
                        <h2>Video bài học</h2>
                        <a href={lesson.videoUrl} target="_blank" rel="noreferrer">
                            Mở video bài học
                        </a>
                    </div>
                )}

                <div className="lesson-text">
                    <h2>Nội dung</h2>
                    <p>{lesson.content || 'Bài học chưa có nội dung văn bản.'}</p>
                </div>

                {lesson.materialUrl && (
                    <div className="lesson-material">
                        <h2>Tài liệu học tập</h2>
                        <a
                            href={lesson.materialUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Xem hoặc tải tài liệu
                        </a>
                    </div>
                )}
            </div>

            <div className="lesson-navigation">
                <Link to="/student/my-courses">← Quay lại khóa học của tôi</Link>
            </div>
        </div>
    );
}

export default LessonDetail;
