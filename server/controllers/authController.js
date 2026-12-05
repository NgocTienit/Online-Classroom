
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Tạo JWT
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Đăng ký tài khoản
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ thông tin'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: 'Mật khẩu phải có ít nhất 6 ký tự'
      });
    }

    const existedUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existedUser) {
      return res.status(400).json({
        message: 'Email đã được sử dụng'
      });
    }

    // Không cho phép tự đăng ký tài khoản Admin
    const userRole = role === 'teacher' ? 'teacher' : 'student';

    const user = await User.create({
      name,
      email,
      password,
      role: userRole
    });

    res.status(201).json({
      message: 'Đăng ký tài khoản thành công',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi đăng ký tài khoản',
      error: error.message
    });
  }
};

// Đăng nhập
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Vui lòng nhập email và mật khẩu'
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        message: 'Email hoặc mật khẩu không chính xác'
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: 'Tài khoản đã bị khóa'
      });
    }

    res.json({
      message: 'Đăng nhập thành công',
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi đăng nhập',
      error: error.message
    });
  }
};

// Lấy thông tin người dùng hiện tại
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: 'Không tìm thấy tài khoản'
      });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy thông tin tài khoản',
      error: error.message
    });
  }
};
