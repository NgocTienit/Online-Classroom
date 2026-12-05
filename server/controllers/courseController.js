
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

// Lấy danh sách khóa học
export const getCourses = async (req, res) => {
  try {
    const { search, category, level } = req.query;

    const filter = {
      status: 'approved',
      isPublished: true
    };

    if (search) {
      filter.$text = { $search: search };
    }

    if (category) filter.category = category;
    if (level) filter.level = level;

    const courses = await Course.find(filter)
      .populate('teacher', 'name email avatar')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách khóa học',
      error: error.message
    });
  }
};

// Lấy tất cả khóa học dành cho Admin
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('teacher', 'name email')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách khóa học',
      error: error.message
    });
  }
};

// Chi tiết khóa học
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('teacher', 'name email avatar')
      .populate('category', 'name');

    if (!course) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    if (
      course.status !== 'approved' ||
      !course.isPublished
    ) {
      const isOwner =
        req.user &&
        course.teacher._id.toString() === req.user.id;

      if (!isOwner && req.user?.role !== 'admin') {
        return res.status(403).json({
          message: 'Khóa học chưa được công khai'
        });
      }
    }

    res.json({ course });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy thông tin khóa học',
      error: error.message
    });
  }
};

// Tạo khóa học
export const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      thumbnail,
      category,
      level,
      price
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: 'Vui lòng nhập tên và mô tả khóa học'
      });
    }

    const course = await Course.create({
      title,
      description,
      thumbnail,
      category: category || null,
      level,
      price,
      teacher: req.user.id,
      status: 'pending',
      isPublished: false
    });

    res.status(201).json({
      message: 'Tạo khóa học thành công. Vui lòng chờ Admin duyệt.',
      course
    });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể tạo khóa học',
      error: error.message
    });
  }
};

// Cập nhật khóa học
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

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
        message: 'Bạn không có quyền sửa khóa học này'
      });
    }

    const allowedFields = [
      'title',
      'description',
      'thumbnail',
      'category',
      'level',
      'price'
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    await course.save();

    res.json({
      message: 'Cập nhật khóa học thành công',
      course
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật khóa học',
      error: error.message
    });
  }
};

// Xóa khóa học
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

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
        message: 'Bạn không có quyền xóa khóa học này'
      });
    }

    await course.deleteOne();

    res.json({
      message: 'Xóa khóa học thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa khóa học',
      error: error.message
    });
  }
};

// Lấy khóa học do giáo viên hiện tại tạo
export const getMyTeachingCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      teacher: req.user.id
    })
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy khóa học của bạn',
      error: error.message
    });
  }
};

// Admin duyệt hoặc từ chối khóa học
export const updateCourseStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Trạng thái khóa học không hợp lệ'
      });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      {
        status,
        isPublished: status === 'approved'
      },
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({
        message: 'Không tìm thấy khóa học'
      });
    }

    res.json({
      message: 'Cập nhật trạng thái khóa học thành công',
      course
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi duyệt khóa học',
      error: error.message
    });
  }
};

// Thống kê khóa học
export const getCourseStats = async (req, res) => {
  try {
    const total = await Course.countDocuments();
    const approved = await Course.countDocuments({ status: 'approved' });
    const pending = await Course.countDocuments({ status: 'pending' });
    const rejected = await Course.countDocuments({ status: 'rejected' });

    res.json({ total, approved, pending, rejected });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy thống kê khóa học',
      error: error.message
    });
  }
};
