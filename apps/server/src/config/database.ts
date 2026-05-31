import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectMongoDB(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log(`📦 MongoDB connected: ${env.MONGODB_URI}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    // Don't crash — allow app to work without MongoDB in dev
    console.warn('⚠️  Running without MongoDB. Some features may be unavailable.');
  }
}

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB error:', err);
});
