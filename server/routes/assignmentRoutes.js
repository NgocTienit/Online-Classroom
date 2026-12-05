
import express from 'express';

import {
  getMyAssignments,
  getCourseAssignments,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment
} from '../controllers/assignmentController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Các đường dẫn cụ thể đặt trước /:id
router.get('/my', protect, authorize('student'), getMyAssignments);

router.get(
  '/course/:courseId',
  protect,
  getCourseAssignments
);

// Giáo viên tạo bài tập
router.post('/', protect, authorize('teacher'), createAssignment);

// Chi tiết bài tập
router.get('/:id', protect, getAssignmentById);

// Cập nhật bài tập
router.put('/:id', protect, authorize('teacher', 'admin'), updateAssignment);

// Xóa bài tập
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteAssignment);

export default router;
