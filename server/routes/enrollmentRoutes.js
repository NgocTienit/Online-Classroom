
import express from 'express';

import {
  enrollCourse,
  getMyCourses,
  getCourseStudents,
  updateProgress
} from '../controllers/enrollmentController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Học viên đăng ký khóa học
router.post('/:id', protect, authorize('student'), enrollCourse);

// Học viên xem khóa học đã đăng ký
router.get('/my-courses', protect, authorize('student'), getMyCourses);

// Giáo viên xem danh sách học viên của khóa học
router.get(
  '/course/:courseId/students',
  protect,
  authorize('teacher', 'admin'),
  getCourseStudents
);

// Cập nhật tiến độ học tập
router.patch(
  '/:id/progress',
  protect,
  authorize('student'),
  updateProgress
);

export default router;
