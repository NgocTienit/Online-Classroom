
import { Link } from 'react-router-dom';

function CourseCard({
    course,
    onEnroll,
    actionLabel = 'Xem khóa học',
    showAction = true
}) {
    if (!course) return null;

    const courseId = course._id || course.id;
    const title = course.title || course.name || 'Khóa học chưa có tên';
    const description =
        course.description || 'Chưa có mô tả cho khóa học này.';

    const image =
        course.thumbnail ||
        course.image ||
        '/images/banner.jpg';

    const teacher =
        course.teacher?.name ||
        course.instructor?.name ||
        course.teacherName ||
        'Chưa cập nhật';

    return (
        <article className="course-card">
            <img
                src={image}
                alt={title}
                className="course-image"
                onError={(event) => {
                    event.currentTarget.src = '/images/banner.jpg';
                }}
            />

            <div className="course-info">
                <h3>{title}</h3>

                <p>{description}</p>

                <p>
                    <strong>Giảng viên:</strong> {teacher}
                </p>

                {course.category && (
                    <span className="course-category">
                        {typeof course.category === 'object'
                            ? course.category.name
                            : course.category}
                    </span>
                )}

                {showAction && (
                    onEnroll ? (
                        <button
                            type="button"
                            className="course-button"
                            onClick={() => onEnroll(course)}
                        >
                            {actionLabel}
                        </button>
                    ) : (
                        <Link
                            to={`/student/courses/${courseId}`}
                            className="course-button"
                        >
                            {actionLabel}
                        </Link>
                    )
                )}
            </div>
        </article>
    );
}

export default CourseCard;
