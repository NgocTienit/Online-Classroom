
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function SubmitAssignment() {
    const { id } = useParams();

    const [assignment, setAssignment] = useState(null);
    const [content, setContent] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAssignment = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `http://localhost:5000/api/assignments/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Không thể tải bài tập.');
                }

                setAssignment(data.assignment || data);

                const oldSubmission =
                    data.mySubmission || data.assignment?.mySubmission;

                if (oldSubmission?.content) {
                    setContent(oldSubmission.content);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAssignment();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!content.trim() && !file) {
            setError('Vui lòng nhập nội dung hoặc chọn tệp bài làm.');
            return;
        }

        try {
            setSubmitting(true);

            const token = localStorage.getItem('token');
            const formData = new FormData();

            formData.append('content', content);

            if (file) {
                formData.append('file', file);
            }

            const response = await fetch(
                `http://localhost:5000/api/assignments/${id}/submit`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Nộp bài thất bại.');
            }

            alert('Nộp bài thành công!');
        } catch (err) {
            setError(err.message || 'Không thể gửi bài tập.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <p>Đang tải bài tập...</p>;

    if (error && !assignment) {
        return <div className="auth-error">{error}</div>;
    }

    if (!assignment) return <p>Không tìm thấy bài tập.</p>;

    return (
        <div className="submit-assignment-page">
            <div className="page-heading">
                <h1>Nộp bài tập</h1>
                <p>{assignment.title}</p>
            </div>

            <div className="assignment-information">
                <h2>Thông tin bài tập</h2>

                <p>{assignment.description || 'Không có mô tả.'}</p>

                <p>
                    <strong>Hạn nộp:</strong>{' '}
                    {assignment.dueDate
                        ? new Date(assignment.dueDate).toLocaleString('vi-VN')
                        : 'Không có hạn nộp'}
                </p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form className="assignment-submit-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="content">Nội dung bài làm</label>
                    <textarea
                        id="content"
                        rows="8"
                        placeholder="Nhập nội dung bài làm của bạn..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="file">Đính kèm tệp bài làm</label>
                    <input
                        id="file"
                        type="file"
                        accept=".pdf,.doc,.docx,.zip,.rar,.txt,.jpg,.png"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                    {file && <p>Tệp đã chọn: {file.name}</p>}
                </div>

                <button
                    type="submit"
                    className="add-button"
                    disabled={submitting}
                >
                    {submitting ? 'Đang gửi bài...' : 'Gửi bài tập'}
                </button>
            </form>

            <div className="lesson-navigation">
                <Link to="/student/assignments">← Quay lại danh sách bài tập</Link>
            </div>
        </div>
    );
}

export default SubmitAssignment;
