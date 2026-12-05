
import express from 'express';

import {
  getCourseLessons,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
} from '../controllers/lessonController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Danh sách bài giảng theo khóa học
router.get(
  '/course/:courseId',
  protect,
  getCourseLessons
);

// Giáo viên tạo bài giảng
router.post('/', protect, authorize('teacher'), createLesson);

// Chi tiết bài giảng
router.get('/:id', protect, getLessonById);

// Cập nhật bài giảng
router.put('/:id', protect, authorize('teacher', 'admin'), updateLesson);

// Xóa bài giảng
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteLesson);

export default router;
