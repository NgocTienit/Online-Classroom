
import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },

    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      default: null
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    title: {
      type: String,
      required: [true, 'Vui lòng nhập tiêu đề bài tập'],
      trim: true
    },

    description: {
      type: String,
      required: [true, 'Vui lòng nhập nội dung bài tập']
    },

    attachments: [
      {
        name: String,
        url: String
      }
    ],

    deadline: {
      type: Date,
      default: null
    },

    maxScore: {
      type: Number,
      default: 10,
      min: 0
    },

    status: {
      type: String,
      enum: ['active', 'closed'],
      default: 'active'
    }
  },
  { timestamps: true }
);

const Assignment = mongoose.model('Assignment', assignmentSchema);

export default Assignment;
