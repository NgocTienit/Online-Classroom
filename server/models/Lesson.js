
import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },

    title: {
      type: String,
      required: [true, 'Vui lòng nhập tên bài học'],
      trim: true
    },

    description: {
      type: String,
      default: ''
    },

    content: {
      type: String,
      default: ''
    },

    videoUrl: {
      type: String,
      default: ''
    },

    materials: [
      {
        name: String,
        url: String,
        type: String
      }
    ],

    order: {
      type: Number,
      default: 1,
      min: 1
    },

    duration: {
      type: Number,
      default: 0
    },

    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

lessonSchema.index({ course: 1, order: 1 });

const Lesson = mongoose.model('Lesson', lessonSchema);

export default Lesson;
