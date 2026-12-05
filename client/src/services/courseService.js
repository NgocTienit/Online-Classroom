
import api from './api';

// Lấy tất cả khóa học
export const getCourses = (params = '') => {
    const query = typeof params === 'string'
        ? params
        : new URLSearchParams(params).toString();

    return api.get(`/courses${query ? `?${query}` : ''}`);
};

// Lấy chi tiết khóa học
export const getCourseById = (id) => {
    return api.get(`/courses/${id}`);
};

// Tạo khóa học
export const createCourse = (courseData) => {
    return api.post('/courses', courseData);
};

// Cập nhật khóa học
export const updateCourse = (id, courseData) => {
    return api.put(`/courses/${id}`, courseData);
};

// Xóa khóa học
export const deleteCourse = (id) => {
    return api.delete(`/courses/${id}`);
};

// Lấy khóa học của giảng viên
export const getMyTeachingCourses = () => {
    return api.get('/courses/teacher/my-courses');
};

// Lấy khóa học học viên đã đăng ký
export const getMyEnrolledCourses = () => {
    return api.get('/enrollments/my-courses');
};

// Đăng ký khóa học
export const enrollCourse = (courseId) => {
    return api.post(`/enrollments/${courseId}`, {});
};
