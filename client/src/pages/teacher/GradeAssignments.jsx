
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function GradeAssignments() {
    const { id } = useParams();
    const [submissions, setSubmissions] = useState([]);
    const [grades, setGrades] = useState({});
    const [feedbacks, setFeedbacks] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchSubmissions = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const response = await fetch(
                `http://localhost:5000/api/teacher/assignments/${id}/submissions`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Không thể tải bài nộp.');
            }

            const list = Array.isArray(data) ? data : data.submissions || [];
            setSubmissions(list);

            const initialGrades = {};
            const initialFeedbacks = {};

            list.forEach((item) => {
                initialGrades[item._id] = item.grade ?? '';
                initialFeedbacks[item._id] = item.feedback ?? '';
            });

            setGrades(initialGrades);
            setFeedbacks(initialFeedbacks);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubmissions();
    }, [id]);

    const handleGrade = async (submissionId) => {
        setError('');

        const score = Number(grades[submissionId]);
        const submission = submissions.find((item) => item._id === submissionId);
        const maxScore = submission?.assignment?.maxScore ?? 10;

        if (grades[submissionId] === '' || !Number.isFinite(score) ||
            score < 0 || score > maxScore) {
            setError(`Điểm phải nằm trong khoảng từ 0 đến ${maxScore}.`);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(
                `http://localhost:5000/api/teacher/submissions/${submissionId}/grade`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        grade: score,
                        feedback: feedbacks[submissionId] || ''
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Lưu điểm thất bại.');
            }

            alert('Đã lưu điểm bài tập.');
            await fetchSubmissions();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="manage-page">
            <div className="page-heading">
                <h1>Chấm điểm bài tập</h1>
                <p>Xem bài nộp, nhập điểm và nhận xét cho học viên.</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? <p>Đang tải bài nộp...</p> : submissions.length ? (
                <div className="grade-list">
                    {submissions.map((item) => {
                        const student = item.student || {};
                        const assignment = item.assignment || {};

                        return (
                            <article className="grade-card" key={item._id}>
                                <h3>{assignment.title || 'Bài tập'}</h3>
                                <p><strong>Học viên:</strong> {student.name || 'Chưa rõ'}</p>
                                <p><strong>Email:</strong> {student.email || '—'}</p>
                                <p><strong>Ngày nộp:</strong> {item.submittedAt
                                    ? new Date(item.submittedAt).toLocaleString('vi-VN')
                                    : '—'}</p>

                                {item.textAnswer && (
                                    <div className="submission-answer">
                                        <strong>Nội dung bài làm:</strong>
                                        <p>{item.textAnswer}</p>
                                    </div>
                                )}

                                {item.fileUrl && (
                                    <p>
                                        <a href={item.fileUrl} target="_blank" rel="noreferrer">
                                            Xem tệp bài nộp
                                        </a>
                                    </p>
                                )}

                                <div className="form-group">
                                    <label>Điểm (tối đa {assignment.maxScore ?? 10})</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max={assignment.maxScore ?? 10}
                                        step="0.1"
                                        value={grades[item._id] ?? ''}
                                        onChange={(e) => setGrades((prev) => ({
                                            ...prev,
                                            [item._id]: e.target.value
                                        }))}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Nhận xét</label>
                                    <textarea
                                        rows="3"
                                        value={feedbacks[item._id] ?? ''}
                                        onChange={(e) => setFeedbacks((prev) => ({
                                            ...prev,
                                            [item._id]: e.target.value
                                        }))}
                                        placeholder="Nhập nhận xét cho học viên..."
                                    />
                                </div>

                                <button onClick={() => handleGrade(item._id)}>
                                    Lưu điểm
                                </button>
                            </article>
                        );
                    })}
                </div>
            ) : <p>Chưa có bài nộp cần chấm.</p>}
        </div>
    );
}

export default GradeAssignments;
