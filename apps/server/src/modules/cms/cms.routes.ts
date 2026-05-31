import { Router, type Request, type Response } from 'express';
import { CmsContent } from '../../models';

const router = Router();

// GET all CMS content for a page
router.get('/content', async (req: Request, res: Response) => {
  try {
    const { page, section, status } = req.query;
    const filter: any = {};
    if (page) filter.page = page;
    if (section) filter.section = section;
    if (status) filter.status = status;
    else filter.status = 'published';

    const content = await CmsContent.find(filter).sort({ key: 1 });
    res.json({ success: true, data: content });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// GET single content by key
router.get('/content/:key', async (req: Request, res: Response) => {
  try {
    const content = await CmsContent.findOne({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ success: false, error: { message: 'Content not found' } });
    }
    res.json({ success: true, data: content });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// POST — Create or update CMS content
router.post('/content', async (req: Request, res: Response) => {
  try {
    const { key, value, label, type, page, section } = req.body;
    const userId = (req as any).user?.id;

    let content = await CmsContent.findOne({ key });

    if (content) {
      // Save to history before updating
      content.history.push({
        value: content.value,
        version: content.version,
        updatedAt: new Date(),
        updatedBy: userId,
      });
      content.value = value;
      content.version += 1;
      if (label) content.label = label;
      if (type) content.type = type;
      if (page) content.page = page;
      if (section) content.section = section;
      content.updatedBy = userId;
      await content.save();
    } else {
      content = await CmsContent.create({
        key, value, label, type, page, section,
        updatedBy: userId,
      });
    }

    res.json({ success: true, data: content });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// PUT — Publish/Unpublish content
router.put('/content/:key/publish', async (req: Request, res: Response) => {
  try {
    const content = await CmsContent.findOneAndUpdate(
      { key: req.params.key },
      { status: req.body.status || 'published' },
      { new: true }
    );
    if (!content) {
      return res.status(404).json({ success: false, error: { message: 'Content not found' } });
    }
    res.json({ success: true, data: content });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// POST — Rollback to a previous version
router.post('/content/:key/rollback', async (req: Request, res: Response) => {
  try {
    const { version } = req.body;
    const content = await CmsContent.findOne({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ success: false, error: { message: 'Content not found' } });
    }

    const historyEntry = content.history.find(h => h.version === version);
    if (!historyEntry) {
      return res.status(404).json({ success: false, error: { message: 'Version not found' } });
    }

    // Save current to history
    content.history.push({
      value: content.value,
      version: content.version,
      updatedAt: new Date(),
      updatedBy: (req as any).user?.id,
    });

    content.value = historyEntry.value;
    content.version += 1;
    content.updatedBy = (req as any).user?.id;
    await content.save();

    res.json({ success: true, data: content });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// DELETE CMS content
router.delete('/content/:key', async (req: Request, res: Response) => {
  try {
    const content = await CmsContent.findOneAndDelete({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ success: false, error: { message: 'Content not found' } });
    }
    res.json({ success: true, message: 'Content deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// GET — Seed default CMS content
router.post('/seed', async (_req: Request, res: Response) => {
  try {
    const defaults = [
      { key: 'hero_title', value: 'Welcome to Sanmarga University', label: 'Hero Title', type: 'text', page: 'home', section: 'hero' },
      { key: 'hero_subtitle', value: 'Empowering Minds, Shaping Futures', label: 'Hero Subtitle', type: 'text', page: 'home', section: 'hero' },
      { key: 'hero_description', value: 'Where cutting-edge AI technology meets world-class education to create the leaders of tomorrow.', label: 'Hero Description', type: 'text', page: 'home', section: 'hero' },
      { key: 'about_vision', value: 'To be a globally recognized center of excellence in education, research, and innovation.', label: 'Vision', type: 'text', page: 'about', section: 'vision' },
      { key: 'about_mission', value: 'To provide world-class education that fosters critical thinking, creativity, and ethical values.', label: 'Mission', type: 'text', page: 'about', section: 'mission' },
      { key: 'contact_email', value: 'info@sanmarga.edu', label: 'Contact Email', type: 'text', page: 'contact', section: 'info' },
      { key: 'contact_phone', value: '+91 80 1234 5678', label: 'Contact Phone', type: 'text', page: 'contact', section: 'info' },
      { key: 'stat_students', value: '4850', label: 'Total Students', type: 'stat', page: 'home', section: 'stats' },
      { key: 'stat_faculty', value: '312', label: 'Total Faculty', type: 'stat', page: 'home', section: 'stats' },
      { key: 'stat_placement', value: '94.5', label: 'Placement Rate %', type: 'stat', page: 'home', section: 'stats' },
    ];

    for (const item of defaults) {
      await CmsContent.findOneAndUpdate(
        { key: item.key },
        { $setOnInsert: item },
        { upsert: true }
      );
    }

    res.json({ success: true, message: 'CMS content seeded', count: defaults.length });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

export default router;
