
import { Routes, Route, Navigate } from 'react-router-dom';

import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import TeacherLayout from './layouts/TeacherLayout';
import StudentLayout from './layouts/StudentLayout';

// Public pages
import Home from './pages/public/Home';

// Auth pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCourses from './pages/admin/ManageCourses';
import ManageCategories from './pages/admin/ManageCategories';

// Teacher pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import MyCourses from './pages/teacher/MyCourses';
import CreateCourse from './pages/teacher/CreateCourse';
import EditCourse from './pages/teacher/EditCourse';
import ManageLessons from './pages/teacher/ManageLessons';
import ManageAssignments from './pages/teacher/ManageAssignments';
import StudentList from './pages/teacher/StudentList';
import GradeAssignments from './pages/teacher/GradeAssignments';

// Student pages
import StudentDashboard from './pages/student/StudentDashboard';
import CourseList from './pages/student/CourseList';
import StudentMyCourses from './pages/student/MyCourses';
import CourseDetail from './pages/student/CourseDetail';
import LessonDetail from './pages/student/LessonDetail';
import AssignmentList from './pages/student/AssignmentList';
import SubmitAssignment from './pages/student/SubmitAssignment';
import MyGrades from './pages/student/MyGrades';


function App() {
    const { user, loading } = useAuth();

    return (
        <Routes>

            {/* =================================
                PUBLIC PAGES
            ================================= */}

            {/* Trang chủ */}
            <Route path="/" element={<Home />} />

            {/* Đăng nhập */}
            <Route path="/login" element={<Login />} />

            {/* Đăng ký */}
            <Route path="/register" element={<Register />} />


            {/* =================================
                ADMIN
            ================================= */}

            <Route
                path="/admin"
                element={
                    <ProtectedRoute
                        user={user}
                        loading={loading}
                        allowedRoles={['admin']}
                    />
                }
            >
                <Route element={<AdminLayout />}>

                    {/* Dashboard */}
                    <Route index element={<AdminDashboard />} />

                    {/* Quản lý người dùng */}
                    <Route
                        path="users"
                        element={<ManageUsers />}
                    />

                    {/* Quản lý khóa học */}
                    <Route
                        path="courses"
                        element={<ManageCourses />}
                    />

                    {/* Quản lý danh mục */}
                    <Route
                        path="categories"
                        element={<ManageCategories />}
                    />

                </Route>
            </Route>


            {/* =================================
                TEACHER
            ================================= */}

            <Route
                path="/teacher"
                element={
                    <ProtectedRoute
                        user={user}
                        loading={loading}
                        allowedRoles={['teacher']}
                    />
                }
            >
                <Route element={<TeacherLayout />}>

                    {/* Dashboard */}
                    <Route
                        index
                        element={<TeacherDashboard />}
                    />

                    <Route
                        path="dashboard"
                        element={<TeacherDashboard />}
                    />

                    {/* Quản lý khóa học */}
                    <Route
                        path="courses"
                        element={<MyCourses />}
                    />

                    {/* Tạo khóa học */}
                    <Route
                        path="courses/create"
                        element={<CreateCourse />}
                    />

                    {/* Chỉnh sửa khóa học */}
                    <Route
                        path="courses/:id/edit"
                        element={<EditCourse />}
                    />

                    {/* Quản lý bài học */}
                    <Route
                        path="courses/:id/lessons"
                        element={<ManageLessons />}
                    />

                    {/* Quản lý bài tập */}
                    <Route
                        path="assignments"
                        element={<ManageAssignments />}
                    />

                    {/* Danh sách học viên */}
                    <Route
                        path="students"
                        element={<StudentList />}
                    />

                    {/* Chấm điểm bài tập */}
                    <Route
                        path="grades"
                        element={<GradeAssignments />}
                    />

                </Route>
            </Route>


            {/* =================================
                STUDENT
            ================================= */}

            <Route
                path="/student"
                element={
                    <ProtectedRoute
                        user={user}
                        loading={loading}
                        allowedRoles={['student']}
                    />
                }
            >
                <Route element={<StudentLayout />}>

                    {/* Dashboard */}
                    <Route
                        index
                        element={<StudentDashboard />}
                    />

                    {/* Danh sách khóa học */}
                    <Route
                        path="courses"
                        element={<CourseList />}
                    />

                    {/* Khóa học của tôi */}
                    <Route
                        path="my-courses"
                        element={<StudentMyCourses />}
                    />

                    {/* Chi tiết khóa học */}
                    <Route
                        path="courses/:id"
                        element={<CourseDetail />}
                    />

                    {/* Chi tiết bài học */}
                    <Route
                        path="lessons/:id"
                        element={<LessonDetail />}
                    />

                    {/* Danh sách bài tập */}
                    <Route
                        path="assignments"
                        element={<AssignmentList />}
                    />

                    {/* Nộp bài tập */}
                    <Route
                        path="assignments/:id/submit"
                        element={<SubmitAssignment />}
                    />

                    {/* Kết quả học tập */}
                    <Route
                        path="grades"
                        element={<MyGrades />}
                    />

                </Route>
            </Route>


            {/* =================================
                404 - PAGE NOT FOUND
            ================================= */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

export default App;
