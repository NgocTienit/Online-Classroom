
import express from 'express';

import {
  register,
  login,
  getMe
} from '../controllers/authController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Đăng ký tài khoản
router.post('/register', register);

// Đăng nhập
router.post('/login', login);

// Lấy thông tin tài khoản hiện tại
router.get('/me', protect, getMe);

export default router;
