// Xử lý đường dẫn API không tồn tại
export const notFound = (req, res, next) => {
  const error = new Error(
    `Không tìm thấy API: ${req.originalUrl}`
  );

  res.status(404);
  next(error);
};

// Xử lý lỗi chung
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  let message = err.message || 'Đã xảy ra lỗi trên máy chủ!';

  // Lỗi MongoDB ObjectId không hợp lệ
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'ID dữ liệu không hợp lệ!';
  }

  // Lỗi dữ liệu trùng lặp
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Dữ liệu đã tồn tại trong hệ thống!';
  }

  // Lỗi validation của Mongoose
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'production'
      ? undefined
      : err.stack
  });
};