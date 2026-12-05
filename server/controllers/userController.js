
import User from '../models/User.js';

// Lấy danh sách người dùng
export const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ users });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách người dùng',
      error: error.message
    });
  }
};

// Lấy chi tiết người dùng
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'Không tìm thấy người dùng'
      });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy thông tin người dùng',
      error: error.message
    });
  }
};

// Cập nhật trạng thái tài khoản
export const updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        message: 'Trạng thái tài khoản không hợp lệ'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'Không tìm thấy người dùng'
      });
    }

    res.json({
      message: isActive ? 'Đã mở khóa tài khoản' : 'Đã khóa tài khoản',
      user
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật tài khoản',
      error: error.message
    });
  }
};

// Cập nhật thông tin cá nhân
export const updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, avatar },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'Không tìm thấy tài khoản'
      });
    }

    res.json({
      message: 'Cập nhật thông tin thành công',
      user
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật thông tin',
      error: error.message
    });
  }
};

// Đổi mật khẩu
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword || newPassword.length < 6) {
      return res.status(400).json({
        message: 'Vui lòng nhập mật khẩu hợp lệ (ít nhất 6 ký tự)'
      });
    }

    const user = await User.findById(req.user.id).select('+password');

    if (!user || !(await user.comparePassword(oldPassword))) {
      return res.status(400).json({
        message: 'Mật khẩu hiện tại không chính xác'
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      message: 'Đổi mật khẩu thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi đổi mật khẩu',
      error: error.message
    });
  }
};
