
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Kết nối MongoDB
import connectDB from './config/db.js';

// Middleware xử lý lỗi
import {
  notFound,
  errorHandler
} from './middleware/errorMiddleware.js';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import submissionRoutes from './routes/submissionRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';

// Khởi tạo Express
const app = express();

// Xác định đường dẫn thư mục hiện tại
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// 1. CẤU HÌNH MIDDLEWARE CƠ BẢN
// ==========================================

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({
  extended: true,
  limit: '10mb'
}));

// Cho phép truy cập file đã tải lên
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

// ==========================================
// 2. API KIỂM TRA SERVER
// ==========================================

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Online Classroom API đang hoạt động!',
    version: '1.0.0'
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend hoạt động bình thường',
    database: 'MongoDB'
  });
});

// ==========================================
// 3. KHAI BÁO CÁC API ROUTES
// ==========================================

app.use('/api/auth', authRoutes);

app.use('/api/users', userRoutes);

app.use('/api/courses', courseRoutes);

app.use('/api/enrollments', enrollmentRoutes);

app.use('/api/assignments', assignmentRoutes);

app.use('/api/submissions', submissionRoutes);

app.use('/api/categories', categoryRoutes);

app.use('/api/lessons', lessonRoutes);

// ==========================================
// 4. XỬ LÝ LỖI
// ==========================================

// API không tồn tại
app.use(notFound);

// Xử lý lỗi chung
app.use(errorHandler);

// ==========================================
// 5. KHỞI ĐỘNG SERVER VÀ KẾT NỐI DATABASE
// ==========================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Kết nối MongoDB trước khi khởi động server
    await connectDB();

    app.listen(PORT, () => {
      console.log('======================================');
      console.log('   ONLINE CLASSROOM BACKEND');
      console.log('======================================');
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`API: http://localhost:${PORT}/api`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log('======================================');
    });
  } catch (error) {
    console.error('Không thể khởi động Server:', error.message);
    process.exit(1);
  }
};

startServer();
