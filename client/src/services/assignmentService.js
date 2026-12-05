
import api from './api';

// Lấy danh sách bài tập
export const getAssignments = () => {
    return api.get('/assignments');
};

// Lấy bài tập theo ID
export const getAssignmentById = (id) => {
    return api.get(`/assignments/${id}`);
};

// Lấy bài tập của học viên
export const getMyAssignments = () => {
    return api.get('/assignments/my');
};

// Tạo bài tập
export const createAssignment = (assignmentData) => {
    return api.post('/assignments', assignmentData);
};

// Cập nhật bài tập
export const updateAssignment = (id, assignmentData) => {
    return api.put(`/assignments/${id}`, assignmentData);
};

// Xóa bài tập
export const deleteAssignment = (id) => {
    return api.delete(`/assignments/${id}`);
};

// Nộp bài tập
export const submitAssignment = (id, content, file) => {
    const formData = new FormData();

    formData.append('content', content || '');

    if (file) {
        formData.append('file', file);
    }

    return api.post(`/assignments/${id}/submit`, formData);
};

// Lấy bài nộp của học viên
export const getMySubmissions = () => {
    return api.get('/submissions/my');
};

// Lấy danh sách bài nộp để giảng viên chấm
export const getAssignmentSubmissions = (assignmentId) => {
    return api.get(`/assignments/${assignmentId}/submissions`);
};

// Chấm điểm bài tập
export const gradeAssignment = (submissionId, gradeData) => {
    return api.put(`/submissions/${submissionId}/grade`, gradeData);
};
