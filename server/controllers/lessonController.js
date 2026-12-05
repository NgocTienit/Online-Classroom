
import Lesson from '../models/Lesson.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

// Lấy danh sách bài giảng của khóa học
export const getCourseLessons = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    const isTeacher =
      course.teacher.toString() === req.user.id;

    const isAdmin = req.user.role === 'admin';

    const isEnrolled = await Enrollment.exists({
      student: req.user.id,
      course: course._id,
      status: { $in: ['active', 'completed'] }
    });

    if (!isTeacher && !isAdmin && !isEnrolled) {
      return res.status(403).json({
        message: 'Bạn chưa đăng ký khóa học này'
      });
    }

    const filter = { course: course._id };

    if (!isTeacher && !isAdmin) {
      filter.isPublished = true;
    }

    const lessons = await Lesson.find(filter)
      .sort({ order: 1 });

    res.json({ lessons });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách bài giảng',
      error: error.message
    });
  }
};

// Lấy chi tiết bài giảng
export const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);

    if (!lesson) {
      return res.status(404).json({
        message: 'Không tìm thấy bài giảng'
      });
    }

    const course = await Course.findById(lesson.course);

    if (!course) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    const isTeacher =
      course.teacher.toString() === req.user.id;

    const isAdmin = req.user.role === 'admin';

    const isEnrolled = await Enrollment.exists({
      student: req.user.id,
      course: course._id,
      status: { $in: ['active', 'completed'] }
    });

    if (
      (!isTeacher && !isAdmin && !isEnrolled) ||
      (!lesson.isPublished && !isTeacher && !isAdmin)
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền xem bài giảng này'
      });
    }

    res.json({ lesson });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy bài giảng',
      error: error.message
    });
  }
};

// Tạo bài giảng
export const createLesson = async (req, res) => {
  try {
    const {
      course,
      title,
      description,
      content,
      videoUrl,
      materials,
      order,
      duration
    } = req.body;

    if (!course || !title) {
      return res.status(400).json({
        message: 'Vui lòng nhập khóa học và tên bài giảng'
      });
    }

    const courseData = await Course.findById(course);

    if (!courseData) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    if (courseData.teacher.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Bạn không có quyền tạo bài giảng cho khóa học này'
      });
    }

    const lesson = await Lesson.create({
      course,
      title,
      description,
      content,
      videoUrl,
      materials: materials || [],
      order: order || 1,
      duration: duration || 0
    });

    res.status(201).json({
      message: 'Tạo bài giảng thành công',
      lesson
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi tạo bài giảng',
      error: error.message
    });
  }
};

// Cập nhật bài giảng
export const updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);

    if (!lesson) {
      return res.status(404).json({
        message: 'Không tìm thấy bài giảng'
      });
    }

    const course = await Course.findById(lesson.course);

    if (
      !course ||
      (
        course.teacher.toString() !== req.user.id &&
        req.user.role !== 'admin'
      )
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền sửa bài giảng này'
      });
    }

    const fields = [
      'title',
      'description',
      'content',
      'videoUrl',
      'materials',
      'order',
      'duration',
      'isPublished'
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        lesson[field] = req.body[field];
      }
    });

    await lesson.save();

    res.json({
      message: 'Cập nhật bài giảng thành công',
      lesson
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật bài giảng',
      error: error.message
    });
  }
};

// Xóa bài giảng
export const deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);

    if (!lesson) {
      return res.status(404).json({
        message: 'Không tìm thấy bài giảng'
      });
    }

    const course = await Course.findById(lesson.course);

    if (
      !course ||
      (
        course.teacher.toString() !== req.user.id &&
        req.user.role !== 'admin'
      )
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền xóa bài giảng này'
      });
    }

    await lesson.deleteOne();

    res.json({
      message: 'Xóa bài giảng thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa bài giảng',
      error: error.message
    });
  }
};
