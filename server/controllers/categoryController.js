
import Category from '../models/Category.js';
import Course from '../models/Course.js';

// Lấy danh sách danh mục
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      isActive: true
    }).sort({ name: 1 });

    res.json({ categories });
  } catch (error) {
    res.status(500).json({
      message: 'Không thể lấy danh sách danh mục',
      error: error.message
    });
  }
};

// Thêm danh mục
export const createCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name) {
      return res.status(400).json({
        message: 'Vui lòng nhập tên danh mục'
      });
    }

    const existing = await Category.findOne({
      name: name.trim()
    });

    if (existing) {
      return res.status(400).json({
        message: 'Danh mục này đã tồn tại'
      });
    }

    const category = await Category.create({
      name,
      description,
      image
    });

    res.status(201).json({
      message: 'Thêm danh mục thành công',
      category
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi thêm danh mục',
      error: error.message
    });
  }
};

// Cập nhật danh mục
export const updateCategory = async (req, res) => {
  try {
    const { name, description, image, isActive } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description, image, isActive },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        message: 'Không tìm thấy danh mục'
      });
    }

    res.json({
      message: 'Cập nhật danh mục thành công',
      category
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi cập nhật danh mục',
      error: error.message
    });
  }
};

// Xóa danh mục
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: 'Không tìm thấy danh mục'
      });
    }

    const usedByCourse = await Course.exists({
      category: category._id
    });

    if (usedByCourse) {
      return res.status(400).json({
        message: 'Danh mục đang được sử dụng bởi khóa học. Hãy chuyển danh mục khóa học trước khi xóa.'
      });
    }

    await category.deleteOne();

    res.json({
      message: 'Xóa danh mục thành công'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Lỗi xóa danh mục',
      error: error.message
    });
  }
};
