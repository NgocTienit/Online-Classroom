
import Submission from '../models/Submission.js';
import Assignment from '../models/Assignment.js';
import Enrollment from '../models/Enrollment.js';

// Học viên nộp bài
export const submitAssignment = async (req, res) => {
  try {
    const { content } = req.body;
    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        message: 'Không tìm thấy bài tập'
      });
    }

    if (assignment.status !== 'active') {
      return res.status(400).json({
        message: 'Bài tập đã đóng'
      });
    }

    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: assignment.course,
      status: { $in: ['active', 'completed'] }
    });

    if (!enrollment) {
      return res.status(403).json({
        message: 'Bạn chưa đăng ký khóa học này'
      });
    }

    if (!content && !req.file) {
      return res.status(400).json({
        message: 'Vui lòng nhập nội dung hoặc tải file bài làm'
      });
    }

    const now = new Date();
    const isLate = assignment.deadline && now > assignment.deadline;

    const fileUrl = req.file
      ? `/uploads/${req.file.filename}`
      : '';

    const submission = await Submission.findOneAndUpdate(
      {
        assignment: assignment._id,
        student: req.user.id
      },
      {
        content: content || '',
        fileUrl,
        fileName: req.file?.originalname || '',
        submittedAt: now,
        score: null,
        feedback: '',
        gradedBy: null,
        gradedAt: null,
        status: isLate ? 'late' : 'submitted'
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    res.status(201).json({
      message: isLate
        ? 'Đã nộp bài (nộp trễ hạn)'
        : 'Nộp bài thành công',
      submission
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi nộp bài',
      error: error.message
    });
  }
};

// Học viên xem bài đã nộp
export const getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      student: req.user.id
    })
      .populate('assignment', 'title deadline maxScore')
      .sort({ submittedAt: -1 });

    res.json({ submissions });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách bài nộp',
      error: error.message
    });
  }
};

// Giáo viên xem bài nộp của một bài tập
export const getAssignmentSubmissions = async (req, res) => {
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
        message: 'Bạn không có quyền xem bài nộp này'
      });
    }

    const submissions = await Submission.find({
      assignment: assignment._id
    })
      .populate('student', 'name email avatar')
      .populate('gradedBy', 'name')
      .sort({ submittedAt: -1 });

    res.json({ submissions });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi lấy danh sách bài nộp',
      error: error.message
    });
  }
};

// Giáo viên chấm điểm
export const gradeAssignment = async (req, res) => {
  try {
    const { score, feedback } = req.body;

    const submission = await Submission.findById(req.params.id)
      .populate('assignment');

    if (!submission) {
      return res.status(404).json({
        message: 'Không tìm thấy bài nộp'
      });
    }

    const assignment = submission.assignment;

    if (
      assignment.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'Bạn không có quyền chấm bài này'
      });
    }

    const numericScore = Number(score);

    if (
      score === undefined ||
      score === null ||
      !Number.isFinite(numericScore) ||
      numericScore < 0 ||
      numericScore > assignment.maxScore
    ) {
      return res.status(400).json({
        message: `Điểm phải nằm trong khoảng 0 đến ${assignment.maxScore}`
      });
    }

    submission.score = numericScore;
    submission.feedback = feedback || '';
    submission.gradedBy = req.user.id;
    submission.gradedAt = new Date();
    submission.status = 'graded';

    await submission.save();

    res.json({
      message: 'Chấm điểm thành công',
      submission
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi chấm điểm',
      error: error.message
    });
  }
};

// Học viên xem điểm
export const getMyGrades = async (req, res) => {
  try {
    const submissions = await Submission.find({
      student: req.user.id,
      status: 'graded'
    })
      .populate('assignment', 'title maxScore deadline')
      .populate('gradedBy', 'name')
      .sort({ gradedAt: -1 });

    res.json({ grades: submissions });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy bảng điểm',
      error: error.message
    });
  }
};
