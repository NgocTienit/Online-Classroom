
import express from 'express';

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Danh sách danh mục
router.get('/', getCategories);

// Admin thêm danh mục
router.post('/', protect, authorize('admin'), createCategory);

// Admin sửa danh mục
router.put('/:id', protect, authorize('admin'), updateCategory);

// Admin xóa danh mục
router.delete('/:id', protect, authorize('admin'), deleteCategory);

export default router;
