
import express from 'express';

import {
  getCourses,
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getMyTeachingCourses,
  updateCourseStatus,
  getCourseStats
} from '../controllers/courseController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Các đường dẫn cụ thể phải đặt trước /:id
router.get('/teacher/my-courses', protect, authorize('teacher'), getMyTeachingCourses);

router.get('/admin/all', protect, authorize('admin'), getAllCourses);

router.get('/admin/stats', protect, authorize('admin'), getCourseStats);

router.patch(
  '/admin/:id/status',
  protect,
  authorize('admin'),
  updateCourseStatus
);

// Danh sách khóa học công khai
router.get('/', getCourses);

// Tạo khóa học
router.post('/', protect, authorize('teacher'), createCourse);

// Chi tiết khóa học
router.get('/:id', protect, getCourseById);

// Cập nhật khóa học
router.put('/:id', protect, authorize('teacher', 'admin'), updateCourse);

// Xóa khóa học
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteCourse);

export default router;
