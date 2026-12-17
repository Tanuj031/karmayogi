import 'dotenv/config';
import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mospi_skill_platform';

let cachedPromise = globalThis._mongoosePromise || null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!cachedPromise) {
    cachedPromise = mongoose.connect(MONGO_URI).then((conn) => {
      console.log(`✅  MongoDB connected → ${conn.connection.host}/${conn.connection.name}`);
      return conn.connection;
    }).catch((err) => {
      cachedPromise = null;
      globalThis._mongoosePromise = null;
      console.error('❌  MongoDB connection error:', err.message);
      throw err;
    });
    globalThis._mongoosePromise = cachedPromise;
  }

  return cachedPromise;
};

export default connectDB;
