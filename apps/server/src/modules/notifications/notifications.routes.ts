import { Router, type Request, type Response } from 'express';

const router = Router();

// In-memory notifications store (replace with DB in production)
let notifications: Array<{
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: boolean;
  link?: string;
  createdAt: Date;
}> = [];

// GET — List user notifications
router.get('/', (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const { unread, limit } = req.query;

  let userNotifs = notifications.filter(n => n.userId === userId);

  if (unread === 'true') {
    userNotifs = userNotifs.filter(n => !n.isRead);
  }

  userNotifs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const limitNum = parseInt(limit as string) || 20;
  userNotifs = userNotifs.slice(0, limitNum);

  res.json({
    success: true,
    data: userNotifs,
    unreadCount: notifications.filter(n => n.userId === userId && !n.isRead).length,
  });
});

// POST — Create notification (internal/admin use)
router.post('/', (req: Request, res: Response) => {
  const { userId, title, message, type, priority, link } = req.body;

  const notification = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    userId,
    title,
    message,
    type: type || 'general',
    priority: priority || 'medium',
    isRead: false,
    link,
    createdAt: new Date(),
  };

  notifications.push(notification);

  // Emit via Socket.IO if available
  const io = (req as any).app?.get?.('io');
  if (io) {
    io.to(`user:${userId}`).emit('notification', notification);
  }

  res.json({ success: true, data: notification });
});

// POST — Broadcast notification to role
router.post('/broadcast', (req: Request, res: Response) => {
  const { role, title, message, type, priority } = req.body;

  // In production, fetch user IDs by role from DB
  const broadcastNotif = {
    id: Date.now().toString(),
    role,
    title,
    message,
    type: type || 'announcement',
    priority: priority || 'medium',
    createdAt: new Date(),
  };

  const io = (req as any).app?.get?.('io');
  if (io) {
    io.to(`role:${role}`).emit('notification', broadcastNotif);
  }

  res.json({ success: true, data: broadcastNotif });
});

// PUT — Mark notification as read
router.put('/:id/read', (req: Request, res: Response) => {
  const notif = notifications.find(n => n.id === req.params.id);
  if (!notif) {
    return res.status(404).json({ success: false, error: { message: 'Notification not found' } });
  }
  notif.isRead = true;
  res.json({ success: true, data: notif });
});

// PUT — Mark all as read
router.put('/read-all', (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  notifications.forEach(n => {
    if (n.userId === userId) n.isRead = true;
  });
  res.json({ success: true, message: 'All notifications marked as read' });
});

// DELETE — Delete notification
router.delete('/:id', (req: Request, res: Response) => {
  const idx = notifications.findIndex(n => n.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ success: false, error: { message: 'Notification not found' } });
  }
  notifications.splice(idx, 1);
  res.json({ success: true, message: 'Notification deleted' });
});

export default router;
