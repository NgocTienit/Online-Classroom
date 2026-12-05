
/**
 * Middleware phân quyền người dùng
 * Các vai trò: admin, teacher, student
 */

const authorize = (...roles) => {
  return (req, res, next) => {
    // Kiểm tra người dùng đã đăng nhập chưa
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Bạn chưa đăng nhập!'
      });
    }

    // Kiểm tra quyền truy cập
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền thực hiện chức năng này!'
      });
    }

    next();
  };
};

export { authorize };
