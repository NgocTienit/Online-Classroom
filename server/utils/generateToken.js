
import jwt from 'jsonwebtoken';

/**
 * Tạo JWT Token cho người dùng
 * @param {string} userId - ID người dùng trong MongoDB
 * @returns {string} JWT Token
 */
const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('Chưa cấu hình JWT_SECRET trong file .env');
  }

  return jwt.sign(
    {
      id: userId.toString()
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '7d'
    }
  );
};

export default generateToken;
