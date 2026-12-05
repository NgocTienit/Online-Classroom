import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Thư mục lưu file
const uploadDir = path.join(process.cwd(), 'uploads');

// Tự động tạo thư mục uploads nếu chưa tồn tại
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Cấu hình nơi lưu trữ
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      '-' +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

// Kiểm tra định dạng file
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [
    '.pdf',
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
    '.ppt',
    '.pptx',
    '.zip',
    '.rar',
    '.txt',
    '.jpg',
    '.jpeg',
    '.png'
  ];

  const extension = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(extension)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        'Định dạng file không được hỗ trợ! Vui lòng chọn PDF, Word, Excel, PowerPoint, ZIP hoặc hình ảnh.'
      )
    );
  }
};

// Cấu hình Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // Tối đa 10MB
  }
});

export { upload };