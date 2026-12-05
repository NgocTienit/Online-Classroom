
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

// Đăng ký khóa học
export const enrollCourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    const course = await Course.findOne({
      _id: courseId,
      status: 'approved',
      isPublished: true
    });

    if (!course) {
      return res.status(404).json({
        message: 'Khóa học không tồn tại hoặc chưa được mở'
      });
    }

    const existing = await Enrollment.findOne({
      student: req.user.id,
      course: courseId
    });

    if (existing) {
      return res.status(400).json({
        message: 'Bạn đã đăng ký khóa học này'
      });
    }

    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId
    });

    await Course.findByIdAndUpdate(courseId, {
      $inc: { studentsCount: 1 }
    });

    res.status(201).json({
      message: 'Đăng ký khóa học thành công',
      enrollment
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Bạn đã đăng ký khóa học này'
      });
    }

    res.status(500).json({
      message: 'Lỗi đăng ký khóa học',
      error: error.message
    });
  }
};

// Lấy khóa học đã đăng ký
export const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
      status: { $in: ['active', 'completed'] }
    })
      .populate({
        path: 'course',
        populate: [
          { path: 'teacher', select: 'name email avatar' },
          { path: 'category', select: 'name' }
        ]
      })
      .sort({ createdAt: -1 });

    res.json({ enrollments });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy khóa học đã đăng ký',
      error: error.message
    });
  }
};

// Lấy danh sách học viên của một khóa học
export const getCourseStudents = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    if (
      req.user.role !== 'admin' &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền xem danh sách này'
      });
    }

    const enrollments = await Enrollment.find({
      course: req.params.courseId,
      status: { $in: ['active', 'completed'] }
    })
      .populate('student', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({ enrollments });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách học viên',
      error: error.message
    });
  }
};

// Cập nhật tiến độ học tập
export const updateProgress = async (req, res) => {
  try {
    const { progress, lessonId } = req.body;

    const enrollment = await Enrollment.findOne({
      _id: req.params.id,
      student: req.user.id
    });

    if (!enrollment) {
      return res.status(404).json({
        message: 'Không tìm thấy đăng ký khóa học'
      });
    }

    if (typeof progress === 'number') {
      enrollment.progress = Math.min(100, Math.max(0, progress));
    }

    if (
      lessonId &&
      !enrollment.completedLessons.some(
        (id) => id.toString() === lessonId
      )
    ) {
      enrollment.completedLessons.push(lessonId);
    }

    if (enrollment.progress >= 100) {
      enrollment.status = 'completed';
    }

    await enrollment.save();

    res.json({
      message: 'Cập nhật tiến độ thành công',
      enrollment
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật tiến độ',
      error: error.message
    });
  }
};
