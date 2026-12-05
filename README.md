# ONLINE CLASSROOM – HỆ THỐNG LỚP HỌC TRỰC TUYẾN

## 1. Giới thiệu dự án

**Online Classroom** là website quản lý và tổ chức lớp học trực tuyến được xây dựng bằng công nghệ MERN Stack. Hệ thống hỗ trợ giáo viên tạo khóa học, quản lý bài học và bài tập; học viên có thể đăng ký khóa học, xem tài liệu, nộp bài tập và theo dõi kết quả học tập.

Dự án được thực hiện nhằm áp dụng kiến thức lập trình Web, xây dựng ứng dụng theo mô hình Client – Server và thực hành quản lý dữ liệu bằng MongoDB.

## 2. Mục tiêu dự án

- Xây dựng hệ thống lớp học trực tuyến thân thiện, dễ sử dụng.
- Hỗ trợ quản lý người dùng theo từng vai trò.
- Cho phép giáo viên quản lý khóa học, bài học và bài tập.
- Hỗ trợ học viên đăng ký khóa học và theo dõi tiến độ học tập.
- Xây dựng chức năng đăng nhập và xác thực bằng JWT.
- Quản lý dữ liệu tập trung bằng MongoDB.

## 3. Công nghệ sử dụng

### Frontend
- ReactJS
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt
- Multer
- CORS

### Công cụ phát triển
- Visual Studio Code
- Git và GitHub
- MongoDB Atlas
- Postman

## 4. Các chức năng chính

### 4.1. Quản trị viên (Admin)
- Quản lý tài khoản người dùng.
- Quản lý danh mục khóa học.
- Quản lý và theo dõi khóa học.
- Quản lý hệ thống.

### 4.2. Giáo viên (Teacher)
- Tạo khóa học mới.
- Chỉnh sửa thông tin khóa học.
- Quản lý bài học.
- Tạo và quản lý bài tập.
- Xem danh sách học viên.
- Chấm điểm bài tập.

### 4.3. Học viên (Student)
- Đăng ký và đăng nhập tài khoản.
- Xem danh sách khóa học.
- Đăng ký tham gia khóa học.
- Xem nội dung bài học.
- Xem và nộp bài tập.
- Theo dõi điểm số và kết quả học tập.

## 5. Cấu trúc thư mục dự án

```text
Online Classroom/
│
├── client/                 # Giao diện người dùng ReactJS
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       └── services/
│
├── server/                 # Backend Node.js và Express.js
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── uploads/
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 6. Yêu cầu cài đặt

Trước khi chạy dự án, cần cài đặt:

- Node.js và npm.
- MongoDB hoặc tài khoản MongoDB Atlas.
- Visual Studio Code.
- Trình duyệt Google Chrome hoặc Microsoft Edge.

## 7. Hướng dẫn cài đặt và chạy dự án

### Bước 1: Tải source code

```bash
git clone https://github.com/NgocTienit/Online-Classroom.git
```

### Bước 2: Cài đặt thư viện Backend

```bash
cd Online-Classroom/server
npm install
```

### Bước 3: Cấu hình môi trường Backend

Tạo file `.env` trong thư mục `server` với nội dung mẫu:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Thay các giá trị mẫu bằng thông tin cấu hình của bạn. Không chia sẻ file `.env` công khai.

### Bước 4: Chạy Backend

```bash
npm run dev
```

Backend chạy tại:

```text
http://localhost:5000
```

### Bước 5: Cài đặt thư viện Frontend

Mở Terminal mới:

```bash
cd Online-Classroom/client
npm install
```

### Bước 6: Chạy Frontend

```bash
npm run dev
```

Frontend chạy tại:

```text
http://localhost:5173
```

## 8. Cơ sở dữ liệu

Dự án sử dụng MongoDB để lưu trữ dữ liệu của hệ thống, bao gồm:

- Người dùng (Users).
- Khóa học (Courses).
- Danh mục (Categories).
- Bài học (Lessons).
- Đăng ký khóa học (Enrollments).
- Bài tập (Assignments).
- Bài nộp và điểm số (Submissions).

## 9. Bảo mật hệ thống

- Sử dụng JWT để xác thực người dùng.
- Phân quyền theo vai trò Admin, Teacher và Student.
- Sử dụng biến môi trường để lưu thông tin cấu hình.
- Không công khai mật khẩu cơ sở dữ liệu và khóa bí mật.
- Kiểm tra quyền truy cập đối với các chức năng được bảo vệ.

## 10. Định hướng phát triển

- Bổ sung chức năng học trực tuyến qua video.
- Tích hợp thông báo cho học viên và giáo viên.
- Bổ sung thống kê kết quả học tập.
- Cải thiện giao diện trên thiết bị di động.
- Tối ưu hiệu suất và tăng cường bảo mật.

## 11. Thông tin dự án

- **Tên dự án:** Online Classroom – Hệ thống lớp học trực tuyến.
- **Loại dự án:** Tiểu luận cuối kỳ – Lập trình Web.
- **Kiến trúc:** MERN Stack.
- **Frontend:** ReactJS.
- **Backend:** Node.js và Express.js.
- **Database:** MongoDB.
- **Repository:** https://github.com/NgocTienit/Online-Classroom

---

© 2026 Online Classroom. All rights reserved.
