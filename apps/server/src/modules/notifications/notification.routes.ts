import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

const notifications = [
  { id: '1', title: 'New Placement Drive', message: 'Google is visiting campus on June 15. Apply now!', type: 'placement', priority: 'high', read: false, createdAt: new Date().toISOString() },
  { id: '2', title: 'Assignment Deadline', message: 'ML Model Report due on June 2', type: 'academic', priority: 'medium', read: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', title: 'Fee Reminder', message: 'Semester fee payment deadline: June 30', type: 'finance', priority: 'high', read: true, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: '4', title: 'Library Update', message: 'New digital resources added to the library', type: 'library', priority: 'low', read: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
];

router.get('/', authenticate, (_req: Request, res: Response) => {
  res.json({ success: true, data: notifications });
});

router.put('/:id/read', authenticate, (req: Request, res: Response) => {
  const notification = notifications.find(n => n.id === req.params.id);
  if (notification) notification.read = true;
  res.json({ success: true });
});

export default router;
