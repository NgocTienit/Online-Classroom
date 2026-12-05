
import Assignment from '../models/Assignment.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

// Lấy bài tập của học viên
export const getMyAssignments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
      status: { $in: ['active', 'completed'] }
    }).select('course');

    const courseIds = enrollments.map((item) => item.course);

    const assignments = await Assignment.find({
      course: { $in: courseIds }
    })
      .populate('course', 'title')
      .populate('teacher', 'name')
      .sort({ deadline: 1 });

    res.json({ assignments });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách bài tập',
      error: error.message
    });
  }
};

// Lấy bài tập theo khóa học
export const getCourseAssignments = async (req, res) => {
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

    const assignments = await Assignment.find({
      course: course._id
    })
      .populate('teacher', 'name')
      .sort({ createdAt: -1 });

    res.json({ assignments });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy bài tập',
      error: error.message
    });
  }
};

// Lấy chi tiết bài tập
export const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('course', 'title teacher')
      .populate('teacher', 'name');

    if (!assignment) {
      return res.status(404).json({
        message: 'Không tìm thấy bài tập'
      });
    }

    const isTeacher =
      assignment.teacher._id.toString() === req.user.id;

    const isAdmin = req.user.role === 'admin';

    const isEnrolled = await Enrollment.exists({
      student: req.user.id,
      course: assignment.course._id,
      status: { $in: ['active', 'completed'] }
    });

    if (!isTeacher && !isAdmin && !isEnrolled) {
      return res.status(403).json({
        message: 'Bạn không có quyền xem bài tập này'
      });
    }

    res.json({ assignment });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy thông tin bài tập',
      error: error.message
    });
  }
};

// Giáo viên tạo bài tập
export const createAssignment = async (req, res) => {
  try {
    const {
      course,
      lesson,
      title,
      description,
      deadline,
      maxScore,
      attachments
    } = req.body;

    if (!course || !title || !description) {
      return res.status(400).json({
        message: 'Vui lòng nhập đầy đủ thông tin bài tập'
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
        message: 'Bạn không có quyền tạo bài tập cho khóa học này'
      });
    }

    const assignment = await Assignment.create({
      course,
      lesson: lesson || null,
      teacher: req.user.id,
      title,
      description,
      deadline: deadline || null,
      maxScore: maxScore ?? 10,
      attachments: attachments || []
    });

    res.status(201).json({
      message: 'Tạo bài tập thành công',
      assignment
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi tạo bài tập',
      error: error.message
    });
  }
};

// Giáo viên cập nhật bài tập
export const updateAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        message: 'Không tìm thấy bài tập'
      });
    }

    if (
      assignment.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền sửa bài tập này'
      });
    }

    const fields = [
      'title',
      'description',
      'lesson',
      'deadline',
      'maxScore',
      'attachments',
      'status'
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        assignment[field] = req.body[field];
      }
    });

    await assignment.save();

    res.json({
      message: 'Cập nhật bài tập thành công',
      assignment
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật bài tập',
      error: error.message
    });
  }
};

// Xóa bài tập
export const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        message: 'Không tìm thấy bài tập'
      });
    }

    if (
      assignment.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền xóa bài tập này'
      });
    }

    await assignment.deleteOne();

    res.json({
      message: 'Xóa bài tập thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa bài tập',
      error: error.message
    });
  }
};
