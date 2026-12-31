import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/BooksData';

export default async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB (Mongoose ${mongoose.version})`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
}
