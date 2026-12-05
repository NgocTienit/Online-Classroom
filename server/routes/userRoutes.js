
import express from 'express';

import {
  getUsers,
  getUserById,
  updateUserStatus,
  updateProfile,
  changePassword
} from '../controllers/userController.js';

import {
  protect,
  authorize
} from '../middleware/authMiddleware.js';

const router = express.Router();

// Người dùng cập nhật thông tin cá nhân
router.put('/profile', protect, updateProfile);

// Người dùng đổi mật khẩu
router.put('/change-password', protect, changePassword);

// Admin quản lý tài khoản
router.get('/', protect, authorize('admin'), getUsers);

router.get('/:id', protect, authorize('admin'), getUserById);

router.patch(
  '/:id/status',
  protect,
  authorize('admin'),
  updateUserStatus
);

export default router;
