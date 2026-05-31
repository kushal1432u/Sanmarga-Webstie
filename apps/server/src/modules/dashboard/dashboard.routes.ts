import { Router, Request, Response } from 'express';
import { authenticate, authorize, ROLES } from '../../middleware/auth.middleware.js';

const router = Router();

// Mock data for dashboards
const dashboardData = {
  chairman: {
    kpis: {
      totalStudents: 4850,
      totalFaculty: 312,
      totalRevenue: 45600000,
      placementRate: 94.5,
      admissionRate: 87.3,
      avgAttendance: 91.2,
      accreditationScore: 3.41,
      researchPapers: 156,
    },
    departments: [
      { name: 'Computer Science', students: 920, faculty: 48, health: 95, color: '#6366f1' },
      { name: 'Electronics', students: 680, faculty: 38, health: 88, color: '#8b5cf6' },
      { name: 'Mechanical', students: 720, faculty: 42, health: 82, color: '#ec4899' },
      { name: 'Civil', students: 540, faculty: 32, health: 79, color: '#f59e0b' },
      { name: 'Business Admin', students: 850, faculty: 45, health: 91, color: '#10b981' },
      { name: 'Arts & Humanities', students: 420, faculty: 35, health: 86, color: '#06b6d4' },
      { name: 'Science', students: 480, faculty: 40, health: 90, color: '#f97316' },
      { name: 'Law', students: 240, faculty: 32, health: 93, color: '#ef4444' },
    ],
    revenueChart: [
      { month: 'Jan', revenue: 3200000, target: 3500000 },
      { month: 'Feb', revenue: 3800000, target: 3500000 },
      { month: 'Mar', revenue: 4100000, target: 4000000 },
      { month: 'Apr', revenue: 3900000, target: 4000000 },
      { month: 'May', revenue: 4500000, target: 4200000 },
      { month: 'Jun', revenue: 4200000, target: 4200000 },
      { month: 'Jul', revenue: 3600000, target: 3800000 },
      { month: 'Aug', revenue: 5200000, target: 4500000 },
      { month: 'Sep', revenue: 4800000, target: 4500000 },
      { month: 'Oct', revenue: 4100000, target: 4000000 },
      { month: 'Nov', revenue: 3700000, target: 3800000 },
      { month: 'Dec', revenue: 4500000, target: 4200000 },
    ],
    admissionFunnel: [
      { stage: 'Inquiries', count: 12400 },
      { stage: 'Applications', count: 8200 },
      { stage: 'Shortlisted', count: 6100 },
      { stage: 'Admitted', count: 4850 },
      { stage: 'Enrolled', count: 4600 },
    ],
    riskIndicators: [
      { label: 'Fee Defaulters', value: 127, severity: 'warning', trend: 'up' },
      { label: 'Low Attendance', value: 89, severity: 'danger', trend: 'up' },
      { label: 'Faculty Shortage', value: 3, severity: 'info', trend: 'stable' },
      { label: 'Pending Complaints', value: 15, severity: 'warning', trend: 'down' },
    ],
    recentActivity: [
      { id: 1, action: 'New admission batch processed', user: 'Admission Office', time: '2 min ago', type: 'admission' },
      { id: 2, action: 'Quarterly financial report generated', user: 'Finance Dept', time: '15 min ago', type: 'finance' },
      { id: 3, action: 'Faculty performance reviews completed', user: 'HR Department', time: '1 hr ago', type: 'hr' },
      { id: 4, action: 'New placement drive announced — TCS', user: 'Placement Cell', time: '2 hr ago', type: 'placement' },
      { id: 5, action: 'Library inventory audit completed', user: 'Library', time: '3 hr ago', type: 'library' },
    ],
    aiRecommendations: [
      { id: 1, title: 'Increase CS Faculty', description: 'Student-faculty ratio in CS is 19:1, above optimal 15:1. Consider hiring 3 more faculty.', priority: 'high', category: 'staffing' },
      { id: 2, title: 'Fee Collection Drive', description: '127 students have pending fees > 30 days. Automated reminder campaign recommended.', priority: 'medium', category: 'finance' },
      { id: 3, title: 'Placement Readiness', description: '23% of final-year students lack required certifications. Recommend skill workshops.', priority: 'high', category: 'placement' },
    ],
  },

  student: {
    profile: {
      name: 'Ananya Gupta',
      rollNo: 'CS2023045',
      department: 'Computer Science',
      semester: 6,
      cgpa: 8.74,
      attendance: 92.3,
    },
    todaySchedule: [
      { time: '09:00', subject: 'Machine Learning', room: 'CS-301', faculty: 'Dr. Arun Patel', type: 'lecture' },
      { time: '10:00', subject: 'Cloud Computing', room: 'CS-205', faculty: 'Prof. Sneha Rao', type: 'lecture' },
      { time: '11:30', subject: 'ML Lab', room: 'Lab-4', faculty: 'Dr. Arun Patel', type: 'lab' },
      { time: '14:00', subject: 'Software Engineering', room: 'CS-102', faculty: 'Prof. Ravi Kumar', type: 'lecture' },
      { time: '15:30', subject: 'Seminar', room: 'Auditorium', faculty: '-', type: 'seminar' },
    ],
    assignments: [
      { id: 1, title: 'ML Model Evaluation Report', subject: 'Machine Learning', deadline: '2026-06-02', status: 'pending', priority: 'high' },
      { id: 2, title: 'Cloud Architecture Diagram', subject: 'Cloud Computing', deadline: '2026-06-05', status: 'in_progress', priority: 'medium' },
      { id: 3, title: 'SE Case Study Analysis', subject: 'Software Engineering', deadline: '2026-06-08', status: 'not_started', priority: 'low' },
      { id: 4, title: 'Database Normalization Exercise', subject: 'DBMS', deadline: '2026-05-28', status: 'submitted', priority: 'medium' },
    ],
    recentGrades: [
      { subject: 'Data Structures', grade: 'A+', score: 95, maxScore: 100 },
      { subject: 'Operating Systems', grade: 'A', score: 88, maxScore: 100 },
      { subject: 'Computer Networks', grade: 'A', score: 86, maxScore: 100 },
      { subject: 'DBMS', grade: 'A+', score: 92, maxScore: 100 },
    ],
    upcomingExams: [
      { subject: 'Machine Learning', date: '2026-06-15', type: 'Mid-Semester' },
      { subject: 'Cloud Computing', date: '2026-06-17', type: 'Mid-Semester' },
    ],
    attendanceBreakdown: [
      { subject: 'Machine Learning', attended: 28, total: 30, percentage: 93.3 },
      { subject: 'Cloud Computing', attended: 25, total: 28, percentage: 89.3 },
      { subject: 'Software Engineering', attended: 27, total: 29, percentage: 93.1 },
      { subject: 'DBMS', attended: 24, total: 26, percentage: 92.3 },
    ],
    notifications: [
      { id: 1, message: 'ML assignment deadline extended to June 2', time: '1 hr ago', read: false, type: 'academic' },
      { id: 2, message: 'New placement drive: Google — apply by June 10', time: '3 hr ago', read: false, type: 'placement' },
      { id: 3, message: 'Library book return due tomorrow', time: '5 hr ago', read: true, type: 'library' },
    ],
  },

  faculty: {
    profile: {
      name: 'Prof. Arun Patel',
      employeeId: 'FAC-CS-012',
      department: 'Computer Science',
      designation: 'Associate Professor',
      experience: '12 years',
      specialization: 'Machine Learning & AI',
    },
    todayClasses: [
      { time: '09:00', subject: 'Machine Learning', section: 'CS-A', room: 'CS-301', students: 62, attendanceMarked: false },
      { time: '11:30', subject: 'ML Lab', section: 'CS-A', room: 'Lab-4', students: 32, attendanceMarked: false },
      { time: '14:00', subject: 'Deep Learning', section: 'CS-B', room: 'CS-205', students: 55, attendanceMarked: true },
    ],
    studentPerformance: {
      avgAttendance: 89.5,
      avgGrade: 78.3,
      atRiskStudents: 8,
      totalStudents: 149,
    },
    pendingSubmissions: [
      { assignment: 'ML Model Report', subject: 'Machine Learning', submitted: 45, total: 62, deadline: '2026-06-02' },
      { assignment: 'DL Research Paper Review', subject: 'Deep Learning', submitted: 38, total: 55, deadline: '2026-06-05' },
    ],
    announcements: [
      { id: 1, title: 'Department Meeting — Friday 3 PM', date: '2026-05-30', priority: 'high' },
      { id: 2, title: 'Research Grant Application Deadline', date: '2026-06-15', priority: 'medium' },
      { id: 3, title: 'Faculty Development Program — AI Workshop', date: '2026-06-20', priority: 'low' },
    ],
    researchActivity: {
      publishedPapers: 24,
      ongoingProjects: 3,
      phdStudents: 4,
      citations: 342,
      hIndex: 12,
    },
  },
};

// GET /api/dashboard/chairman
router.get('/chairman', authenticate, authorize(ROLES.CHAIRMAN, ROLES.SUPER_ADMIN, ROLES.PRINCIPAL), (_req: Request, res: Response) => {
  res.json({ success: true, data: dashboardData.chairman });
});

// GET /api/dashboard/student
router.get('/student', authenticate, authorize(ROLES.STUDENT, ROLES.SUPER_ADMIN), (_req: Request, res: Response) => {
  res.json({ success: true, data: dashboardData.student });
});

// GET /api/dashboard/faculty
router.get('/faculty', authenticate, authorize(ROLES.FACULTY, ROLES.SUPER_ADMIN, ROLES.HOD), (_req: Request, res: Response) => {
  res.json({ success: true, data: dashboardData.faculty });
});

// GET /api/dashboard/overview (general stats for any authenticated user)
router.get('/overview', authenticate, (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      totalStudents: dashboardData.chairman.kpis.totalStudents,
      totalFaculty: dashboardData.chairman.kpis.totalFaculty,
      departments: dashboardData.chairman.departments.length,
      placementRate: dashboardData.chairman.kpis.placementRate,
    },
  });
});

export default router;
