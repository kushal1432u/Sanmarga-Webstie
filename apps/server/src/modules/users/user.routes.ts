import { Router, Request, Response } from 'express';
import { authenticate, authorize, ROLES } from '../../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticate, authorize(ROLES.SUPER_ADMIN, ROLES.CHAIRMAN, ROLES.PRINCIPAL), (_req: Request, res: Response) => {
  res.json({ success: true, data: [], total: 0, message: 'Users module - coming in Phase 2' });
});

router.get('/:id', authenticate, (req: Request, res: Response) => {
  res.json({ success: true, data: { id: req.params.id }, message: 'User detail - coming in Phase 2' });
});

export default router;
