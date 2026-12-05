
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { authorize } from './roleMiddleware.js';

/**
 * Middleware xác thực JWT
 */
const protect = async (req, res, next) => {
  try {
    // Lấy token từ Header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Bạn chưa đăng nhập! Vui lòng đăng nhập.'
      });
    }

    const token = authHeader.split(' ')[1];

    // Kiểm tra JWT_SECRET
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET chưa được cấu hình!');
    }

    // Xác minh token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Tìm tài khoản trong MongoDB
    const user = await User.findById(decoded.id)
      .select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Không tìm thấy tài khoản!'
      });
    }

    // Kiểm tra tài khoản có bị khóa không
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Tài khoản của bạn đã bị khóa!'
      });
    }

    // Lưu thông tin người dùng vào request
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token không hợp lệ hoặc đã hết hạn!',
      error: process.env.NODE_ENV === 'development'
        ? error.message
        : undefined
    });
  }
};

// Xuất các middleware
export { protect, authorize };
