import dotenv from 'dotenv';
dotenv.config();

export const env = {
  // Server
  PORT: parseInt(process.env.PORT || '5000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'eduverse-x-super-secret-key-2025',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'eduverse-x-refresh-secret-key-2025',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  
  // Database
  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eduverse',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/eduverse',
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  
  // AI
  OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
  DEFAULT_AI_MODEL: process.env.DEFAULT_AI_MODEL || 'deepseek-r1:latest',
  
  // Frontend
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',
  
  // Email
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  
  // Google OAuth
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || '',
  
  // Upload
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '52428800', 10), // 50MB
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
};
