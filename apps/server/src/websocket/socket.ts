import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { JwtPayload } from '../middleware/auth.middleware.js';

export function setupSocketHandlers(io: Server) {
  // Authentication middleware for socket connections
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
      (socket as any).user = decoded;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user as JwtPayload;
    console.log(`🔌 User connected: ${user.email} (${user.role})`);

    // Join role-based room
    socket.join(`role:${user.role}`);
    
    // Join personal room
    socket.join(`user:${user.userId}`);

    // Join department room if applicable
    if (user.departmentId) {
      socket.join(`dept:${user.departmentId}`);
    }

    // Handle real-time notifications
    socket.on('notification:read', (notificationId: string) => {
      console.log(`📖 Notification ${notificationId} read by ${user.email}`);
    });

    // Handle typing indicators for chat
    socket.on('chat:typing', (data: { conversationId: string }) => {
      socket.to(`conversation:${data.conversationId}`).emit('chat:typing', {
        userId: user.userId,
        email: user.email,
      });
    });

    // Handle real-time attendance updates
    socket.on('attendance:update', (data: any) => {
      io.to(`role:faculty`).to(`role:hod`).to(`role:principal`).emit('attendance:updated', data);
    });

    socket.on('disconnect', () => {
      console.log(`🔌 User disconnected: ${user.email}`);
    });
  });

  console.log('📡 WebSocket handlers initialized');
}

// Helper to emit to specific users/roles
export function emitToUser(io: Server, userId: string, event: string, data: any) {
  io.to(`user:${userId}`).emit(event, data);
}

export function emitToRole(io: Server, role: string, event: string, data: any) {
  io.to(`role:${role}`).emit(event, data);
}

export function emitToDepartment(io: Server, departmentId: string, event: string, data: any) {
  io.to(`dept:${departmentId}`).emit(event, data);
}
