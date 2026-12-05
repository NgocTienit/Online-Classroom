
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log('================================');
    console.log('MongoDB kết nối thành công!');
    console.log(`Database: ${conn.connection.name}`);
    console.log('================================');
  } catch (error) {
    console.error('Không thể kết nối MongoDB:', error.message);
    process.exit(1);
  }
};

export default connectDB;
