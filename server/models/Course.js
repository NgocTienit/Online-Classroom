
import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Vui lòng nhập tên khóa học'],
      trim: true,
      maxlength: 200
    },

    description: {
      type: String,
      required: [true, 'Vui lòng nhập mô tả khóa học']
    },

    thumbnail: {
      type: String,
      default: '/images/banner.jpg'
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null
    },

    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },

    price: {
      type: Number,
      default: 0,
      min: 0
    },

    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },

    isPublished: {
      type: Boolean,
      default: false
    },

    studentsCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

courseSchema.index({ title: 'text', description: 'text' });

const Course = mongoose.model('Course', courseSchema);

export default Course;
