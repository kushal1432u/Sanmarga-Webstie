import { Router, Request, Response } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';

const router = Router();

const departments = [
  { id: 'cs', name: 'Computer Science & Engineering', code: 'CSE', hod: 'Dr. Meena Iyer', students: 920, faculty: 48, programs: ['B.Tech CSE', 'M.Tech CSE', 'PhD CS'], established: 1995 },
  { id: 'ece', name: 'Electronics & Communication', code: 'ECE', hod: 'Dr. Ramesh Babu', students: 680, faculty: 38, programs: ['B.Tech ECE', 'M.Tech VLSI'], established: 1998 },
  { id: 'mech', name: 'Mechanical Engineering', code: 'ME', hod: 'Dr. Suresh Reddy', students: 720, faculty: 42, programs: ['B.Tech ME', 'M.Tech Design'], established: 1995 },
  { id: 'civil', name: 'Civil Engineering', code: 'CE', hod: 'Dr. Kavitha Rao', students: 540, faculty: 32, programs: ['B.Tech CE', 'M.Tech Structures'], established: 2000 },
  { id: 'bba', name: 'Business Administration', code: 'BBA', hod: 'Dr. Anand Mohan', students: 850, faculty: 45, programs: ['BBA', 'MBA', 'PhD Management'], established: 2002 },
  { id: 'arts', name: 'Arts & Humanities', code: 'AH', hod: 'Dr. Lakshmi Devi', students: 420, faculty: 35, programs: ['BA English', 'BA History', 'MA English'], established: 2005 },
  { id: 'science', name: 'Basic Sciences', code: 'BS', hod: 'Dr. Nagaraj K', students: 480, faculty: 40, programs: ['B.Sc Physics', 'B.Sc Chemistry', 'M.Sc Mathematics'], established: 1995 },
  { id: 'law', name: 'Law', code: 'LAW', hod: 'Dr. Priya Kumari', students: 240, faculty: 32, programs: ['BA LLB', 'LLM'], established: 2010 },
];

router.get('/', authenticate, (_req: Request, res: Response) => {
  res.json({ success: true, data: departments });
});

router.get('/:id', authenticate, (req: Request, res: Response) => {
  const dept = departments.find(d => d.id === req.params.id);
  if (!dept) {
    res.status(404).json({ success: false, error: { message: 'Department not found' } });
    return;
  }
  res.json({ success: true, data: dept });
});

export default router;
