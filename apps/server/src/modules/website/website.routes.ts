import { Router, type Request, type Response } from 'express';
import { Faculty, Result, Testimonial, Management, Event, HeroSlide, About, Course, Facility, BatchResultSummary } from '../../models/website.js';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';

const router = Router();

// ═══════════════════════════════════════════════════
// HELPER: Generic CRUD factory
// ═══════════════════════════════════════════════════

function buildCrud(Model: any, entityName: string) {
  const sub = Router();

  // GET all (public)
  sub.get('/', async (req: Request, res: Response) => {
    try {
      const filter: any = {};
      if (req.query.active !== 'false') filter.isActive = true;
      if (req.query.department) filter.department = req.query.department;
      if (req.query.category) filter.category = req.query.category;
      if (req.query.year) filter.year = req.query.year;
      if (req.query.type) filter.type = req.query.type;
      if (req.query.examType) filter.examType = req.query.examType;

      const sort: any = req.query.sort === 'date' ? { date: -1 } : { order: 1, createdAt: -1 };
      const items = await Model.find(filter).sort(sort);
      res.json({ success: true, data: items });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  // GET by ID (public)
  sub.get('/:id', async (req: Request, res: Response) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, error: { message: `${entityName} not found` } });
      }
      res.json({ success: true, data: item });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  // POST create (admin only)
  sub.post('/', authenticate, authorize('chairman', 'super_admin', 'principal'), async (req: Request, res: Response) => {
    try {
      const item = await Model.create(req.body);
      res.status(201).json({ success: true, data: item });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  // PUT update (admin only)
  sub.put('/:id', authenticate, authorize('chairman', 'super_admin', 'principal'), async (req: Request, res: Response) => {
    try {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) {
        return res.status(404).json({ success: false, error: { message: `${entityName} not found` } });
      }
      res.json({ success: true, data: item });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  // DELETE (admin only)
  sub.delete('/:id', authenticate, authorize('chairman', 'super_admin', 'principal'), async (req: Request, res: Response) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, error: { message: `${entityName} not found` } });
      }
      res.json({ success: true, message: `${entityName} deleted` });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  // PATCH toggle active (admin only)
  sub.patch('/:id/toggle', authenticate, authorize('chairman', 'super_admin', 'principal'), async (req: Request, res: Response) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, error: { message: `${entityName} not found` } });
      }
      item.isActive = !item.isActive;
      await item.save();
      res.json({ success: true, data: item });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { message: error.message } });
    }
  });

  return sub;
}

// ═══════════════════════════════════════════════════
// MOUNT ENTITY ROUTES
// ═══════════════════════════════════════════════════

router.use('/faculty', buildCrud(Faculty, 'Faculty'));
router.use('/results', buildCrud(Result, 'Result'));
router.use('/batch-results', buildCrud(BatchResultSummary, 'BatchResultSummary'));
router.use('/testimonials', buildCrud(Testimonial, 'Testimonial'));
router.use('/management', buildCrud(Management, 'Management'));
router.use('/events', buildCrud(Event, 'Event'));
router.use('/hero-slides', buildCrud(HeroSlide, 'HeroSlide'));
router.use('/courses', buildCrud(Course, 'Course'));
router.use('/facilities', buildCrud(Facility, 'Facility'));

// ═══════════════════════════════════════════════════
// ABOUT SECTION (SINGLETON)
// ═══════════════════════════════════════════════════

router.get('/about', async (req: Request, res: Response) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({ imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' });
    }
    res.json({ success: true, data: about });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.put('/about', authenticate, authorize('chairman', 'super_admin'), async (req: Request, res: Response) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create(req.body);
    } else {
      about = await About.findByIdAndUpdate(about._id, req.body, { new: true });
    }
    res.json({ success: true, data: about });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ═══════════════════════════════════════════════════
// SEED DEFAULT DATA
// ═══════════════════════════════════════════════════

router.post('/seed', authenticate, authorize('chairman', 'super_admin'), async (_req: Request, res: Response) => {
  try {
    // Seed Hero Slides
    const heroCount = await HeroSlide.countDocuments();
    if (heroCount === 0) {
      await HeroSlide.insertMany([
        { title: 'The Future of University Management', subtitle: 'AI-Powered Autonomous Operating System for the modern university.', mediaUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', mediaType: 'image', ctaText: 'Apply Now', ctaLink: '/admissions', order: 1 },
        { title: 'Excellence in Education', subtitle: 'Discover what makes Sanmarga University the preferred choice for students seeking world-class education.', mediaUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', mediaType: 'image', ctaText: 'Explore Campus', ctaLink: '/about', order: 2 },
      ]);
    }

    // Seed Faculty
    const facultyCount = await Faculty.countDocuments();
    if (facultyCount === 0) {
      await Faculty.insertMany([
        { name: 'Dr. Arun Patel', designation: 'Professor & HOD', department: 'Physics', qualification: 'Ph.D Physics, IISc Bangalore', experience: '18 years', email: 'arun.patel@rvpu.edu', specialization: 'Quantum Mechanics', order: 1 },
        { name: 'Prof. Meena Iyer', designation: 'Associate Professor', department: 'Chemistry', qualification: 'M.Sc Chemistry, Mysore University', experience: '14 years', email: 'meena.iyer@rvpu.edu', specialization: 'Organic Chemistry', order: 2 },
        { name: 'Dr. Suresh Nair', designation: 'Professor & HOD', department: 'Mathematics', qualification: 'Ph.D Mathematics, IIT Madras', experience: '20 years', email: 'suresh.nair@rvpu.edu', specialization: 'Applied Mathematics', order: 3 },
        { name: 'Prof. Kavitha Menon', designation: 'Senior Lecturer', department: 'Biology', qualification: 'M.Sc Zoology, Bangalore University', experience: '12 years', email: 'kavitha.menon@rvpu.edu', specialization: 'Genetics', order: 4 },
        { name: 'Dr. Ramesh Kulkarni', designation: 'Professor & HOD', department: 'Computer Science', qualification: 'Ph.D Computer Science, IIIT Hyderabad', experience: '15 years', email: 'ramesh.k@rvpu.edu', specialization: 'AI & Machine Learning', order: 5 },
        { name: 'Prof. Deepa Sharma', designation: 'Assistant Professor', department: 'Commerce', qualification: 'M.Com, CA, Bangalore University', experience: '10 years', email: 'deepa.sharma@rvpu.edu', specialization: 'Financial Accounting', order: 6 },
      ]);
    }

    // Seed Results
    const resultCount = await Result.countDocuments();
    if (resultCount === 0) {
      await Result.insertMany([
        { studentName: 'Priya Sharma', stream: 'PCMB', year: '2024-25', percentage: 98.5, rank: 'State 3rd', examType: 'II PUC', isTopper: true },
        { studentName: 'Rahul Verma', stream: 'PCMC', year: '2024-25', percentage: 97.8, rank: 'District 1st', examType: 'II PUC', isTopper: true },
        { studentName: 'Anita Reddy', stream: 'Commerce', year: '2024-25', percentage: 96.2, rank: 'College Topper', examType: 'II PUC', isTopper: true },
        { studentName: 'Karthik Nair', stream: 'PCME', year: '2024-25', percentage: 95.4, rank: 'State 12th', examType: 'II PUC', isTopper: true },
        { studentName: 'Sneha Patil', stream: 'PCMB', year: '2023-24', percentage: 97.2, rank: 'State 5th', examType: 'II PUC', isTopper: true },
      ]);
    }

    // Seed Testimonials
    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      await Testimonial.insertMany([
        { name: 'Priya Sharma', role: 'PCMB Graduate, 2025', company: 'AIIMS Delhi', quote: 'RV PU College transformed my career. The faculty support and NEET coaching helped me crack AIIMS on my first attempt.', type: 'alumni', rating: 5, order: 1 },
        { name: 'Rahul Verma', role: 'PCMC Graduate, 2024', company: 'IIT Bombay', quote: 'The coding labs and competitive exam preparation at RV PU are extraordinary. Got into IIT Bombay with AIR 156.', type: 'alumni', rating: 5, order: 2 },
        { name: 'Mrs. Lakshmi Devi', role: 'Parent of Anita Reddy', quote: 'As a parent, I am extremely satisfied with the holistic development my daughter received. The management is very approachable.', type: 'parent', rating: 5, order: 3 },
      ]);
    }

    // Seed Management
    const managementCount = await Management.countDocuments();
    if (managementCount === 0) {
      await Management.insertMany([
        { name: 'Sri Shivananda Sharma', designation: 'Founder & President', message: 'Our vision is to create a center of academic excellence that nurtures future leaders with strong values and modern skills.', bio: 'Sri Shivananda Sharma founded RV PU College with a vision to provide quality education accessible to all. With over 40 years of service to education, he continues to inspire generations.', order: 1 },
        { name: 'Dr. Rajesh Kumar', designation: 'Principal', message: 'We are committed to providing an environment that encourages intellectual curiosity, critical thinking, and holistic development.', bio: 'Dr. Rajesh Kumar holds a Ph.D. in Education Management and has been leading RV PU College for over 15 years with distinction.', order: 2 },
        { name: 'Sri Ramachandra Rao', designation: 'Hon. Secretary', message: 'Education is the most powerful tool to change the world. At RV PU, we strive to make this tool accessible and effective.', order: 3 },
        { name: 'Smt. Padmavathi Devi', designation: 'Hon. Joint Secretary', message: 'We believe in the potential of every student and work tirelessly to provide them with the best resources and guidance.', order: 4 },
      ]);
    }

    // Seed Events
    const eventCount = await Event.countDocuments();
    if (eventCount === 0) {
      await Event.insertMany([
        { title: 'Annual Science Exhibition 2025', description: 'Showcase of innovative student projects in science and technology.', date: new Date('2025-12-15'), venue: 'Main Auditorium', category: 'academic', isFeatured: true },
        { title: 'Cultural Fest - Utsav 2025', description: 'Annual cultural extravaganza with dance, music, drama, and art competitions.', date: new Date('2025-11-20'), venue: 'Campus Grounds', category: 'cultural', isFeatured: true },
        { title: 'Inter-College Sports Meet', description: 'District-level sports championship featuring athletics, cricket, basketball, and more.', date: new Date('2025-10-10'), venue: 'Sports Complex', category: 'sports', isFeatured: true },
        { title: 'Career Guidance Workshop', description: 'Expert sessions on career planning after PUC for science, commerce, and arts students.', date: new Date('2025-09-05'), venue: 'Seminar Hall', category: 'academic', isPast: true },
      ]);
    }

    res.json({ success: true, message: 'Website data seeded successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

export default router;
