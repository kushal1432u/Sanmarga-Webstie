import http from 'http';
import { Server as SocketServer } from 'socket.io';
import app from './app.js';
import { env } from './config/env.js';
import { connectMongoDB } from './config/database.js';
import { setupSocketHandlers } from './websocket/socket.js';

const server = http.createServer(app);

// Socket.IO setup
const io = new SocketServer(server, {
  cors: {
    origin: env.CLIENT_URL,
    methods: ['GET', 'POST'],
    credentials: true,
  },
  transports: ['websocket', 'polling'],
});

setupSocketHandlers(io);

// Make io accessible to routes
app.set('io', io);

async function bootstrap() {
  try {
    // Connect MongoDB
    await connectMongoDB();
    console.log('✅ MongoDB connected');

    // Start server
    server.listen(env.PORT, () => {
      console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║       🎓 EDUVERSE X — AI University Operating System     ║
║                                                          ║
║       🚀 Server running on port ${env.PORT}                  ║
║       🌍 Environment: ${env.NODE_ENV.padEnd(15)}                ║
║       🤖 AI Engine: ${env.OLLAMA_BASE_URL}          ║
║       📡 WebSocket: enabled                              ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🔄 SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('🔄 SIGINT received, shutting down...');
  server.close(() => {
    process.exit(0);
  });
});

bootstrap();
