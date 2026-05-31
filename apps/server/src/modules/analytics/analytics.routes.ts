import { Router, type Request, type Response } from 'express';
import { AnalyticsEvent } from '../../models';

const router = Router();

// POST — Track an analytics event
router.post('/track', async (req: Request, res: Response) => {
  try {
    const { event, category, metadata } = req.body;
    const userId = (req as any).user?.id;
    const role = (req as any).user?.role;

    await AnalyticsEvent.create({
      event,
      category,
      userId,
      role,
      metadata,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// GET — Dashboard analytics summary
router.get('/dashboard', async (_req: Request, res: Response) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [totalEvents, weeklyEvents, topEvents, roleDistribution] = await Promise.all([
      AnalyticsEvent.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      AnalyticsEvent.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo } } },
        { $group: { _id: '$event', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      AnalyticsEvent.aggregate([
        { $match: { createdAt: { $gte: thirtyDaysAgo }, role: { $ne: null } } },
        { $group: { _id: '$role', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    // Daily activity for chart
    const dailyActivity = await AnalyticsEvent.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalEvents,
        weeklyEvents,
        topEvents,
        roleDistribution,
        dailyActivity,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// GET — Real-time active users (last 5 min)
router.get('/active-users', async (_req: Request, res: Response) => {
  try {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    const activeUsers = await AnalyticsEvent.aggregate([
      { $match: { createdAt: { $gte: fiveMinutesAgo }, userId: { $ne: null } } },
      { $group: { _id: '$userId', role: { $last: '$role' }, lastSeen: { $max: '$createdAt' } } },
    ]);

    const byRole = await AnalyticsEvent.aggregate([
      { $match: { createdAt: { $gte: fiveMinutesAgo }, role: { $ne: null } } },
      { $group: { _id: { userId: '$userId', role: '$role' } } },
      { $group: { _id: '$_id.role', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalActive: activeUsers.length,
        byRole,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// GET — Page view analytics
router.get('/page-views', async (req: Request, res: Response) => {
  try {
    const days = parseInt(req.query.days as string) || 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const pageViews = await AnalyticsEvent.aggregate([
      { $match: { event: 'page_view', createdAt: { $gte: since } } },
      { $group: { _id: '$metadata.path', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ]);

    res.json({ success: true, data: pageViews });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

export default router;
