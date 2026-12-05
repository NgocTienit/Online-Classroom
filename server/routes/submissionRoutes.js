
import express from 'express';

import {
  submitAssignment,
  getMySubmissions,
  getAssignmentSubmissions,
  gradeAssignment,
  getMyGrades
} from '../controllers/submissionController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Học viên xem bài đã nộp
router.get('/my', protect, authorize('student'), getMySubmissions);

// Học viên xem điểm
router.get('/grades/my', protect, authorize('student'), getMyGrades);

// Học viên nộp bài tập, có thể đính kèm file
router.post(
  '/:id/submit',
  protect,
  authorize('student'),
  upload.single('file'),
  submitAssignment
);

// Giáo viên xem bài nộp của bài tập
router.get(
  '/assignment/:id',
  protect,
  authorize('teacher', 'admin'),
  getAssignmentSubmissions
);

// Giáo viên chấm điểm
router.put(
  '/:id/grade',
  protect,
  authorize('teacher', 'admin'),
  gradeAssignment
);

export default router;
