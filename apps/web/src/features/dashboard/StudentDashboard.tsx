import { motion } from 'framer-motion';
import {
  BookOpen, Clock, ClipboardCheck, FileText, Calendar, TrendingUp,
  Bell, ChevronRight, Award, BarChart3, AlertCircle, CheckCircle2
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function StudentDashboard() {
  const attendanceData = [
    { name: 'Present', value: 92.3, color: '#10b981' },
    { name: 'Absent', value: 7.7, color: '#1e293b' },
  ];

  const schedule = [
    { time: '09:00', subject: 'Machine Learning', room: 'CS-301', faculty: 'Dr. Arun Patel', type: 'lecture', color: '#6366f1' },
    { time: '10:00', subject: 'Cloud Computing', room: 'CS-205', faculty: 'Prof. Sneha Rao', type: 'lecture', color: '#8b5cf6' },
    { time: '11:30', subject: 'ML Lab', room: 'Lab-4', faculty: 'Dr. Arun Patel', type: 'lab', color: '#06b6d4' },
    { time: '14:00', subject: 'Software Engineering', room: 'CS-102', faculty: 'Prof. Ravi Kumar', type: 'lecture', color: '#f59e0b' },
    { time: '15:30', subject: 'Seminar', room: 'Auditorium', faculty: '-', type: 'seminar', color: '#10b981' },
  ];

  const assignments = [
    { title: 'ML Model Evaluation Report', subject: 'Machine Learning', deadline: 'Jun 2', status: 'pending', priority: 'high' },
    { title: 'Cloud Architecture Diagram', subject: 'Cloud Computing', deadline: 'Jun 5', status: 'in_progress', priority: 'medium' },
    { title: 'SE Case Study Analysis', subject: 'Software Engineering', deadline: 'Jun 8', status: 'not_started', priority: 'low' },
    { title: 'Database Normalization', subject: 'DBMS', deadline: 'May 28', status: 'submitted', priority: 'done' },
  ];

  const recentGrades = [
    { subject: 'Data Structures', grade: 'A+', score: 95, color: '#10b981' },
    { subject: 'Operating Systems', grade: 'A', score: 88, color: '#6366f1' },
    { subject: 'Computer Networks', grade: 'A', score: 86, color: '#8b5cf6' },
    { subject: 'DBMS', grade: 'A+', score: 92, color: '#06b6d4' },
  ];

  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    pending: { bg: 'bg-amber-500/15', text: 'text-amber-400', label: 'Pending' },
    in_progress: { bg: 'bg-indigo-500/15', text: 'text-indigo-400', label: 'In Progress' },
    not_started: { bg: 'bg-slate-500/15', text: 'text-slate-400', label: 'Not Started' },
    submitted: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', label: 'Submitted' },
  };

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
          Good Evening, Ananya 👋
        </h1>
        <p className="text-sm text-slate-500 mt-1">B.Tech CSE • Semester 6 • Roll No: CS2023045</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="neo-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center">
              <ClipboardCheck className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <ResponsiveContainer width={50} height={50}>
              <PieChart>
                <Pie data={attendanceData} innerRadius={15} outerRadius={22} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                  {attendanceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xl font-bold text-white">92.3%</p>
          <p className="text-xs text-slate-500">Attendance</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="neo-card p-4">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 flex items-center justify-center mb-3">
            <Award className="w-4.5 h-4.5 text-indigo-400" />
          </div>
          <p className="text-xl font-bold text-white">8.74</p>
          <p className="text-xs text-slate-500">CGPA</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="neo-card p-4">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center mb-3">
            <FileText className="w-4.5 h-4.5 text-amber-400" />
          </div>
          <p className="text-xl font-bold text-white">3</p>
          <p className="text-xs text-slate-500">Pending Tasks</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="neo-card p-4">
          <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center mb-3">
            <Calendar className="w-4.5 h-4.5 text-violet-400" />
          </div>
          <p className="text-xl font-bold text-white">2</p>
          <p className="text-xs text-slate-500">Upcoming Exams</p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Today's Schedule */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="neo-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-semibold text-white">Today's Schedule</h3>
            </div>
            <span className="text-xs text-slate-500">5 classes</span>
          </div>
          <div className="space-y-2">
            {schedule.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/20 hover:bg-slate-800/40 transition-colors group cursor-pointer"
              >
                <div className="text-center min-w-[50px]">
                  <span className="text-sm font-semibold text-white">{item.time}</span>
                </div>
                <div className="w-1 h-10 rounded-full" style={{ backgroundColor: item.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{item.subject}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-slate-500">{item.faculty}</span>
                    <span className="text-[10px] text-slate-600">•</span>
                    <span className="text-[10px] text-slate-500">{item.room}</span>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${
                  item.type === 'lab' ? 'bg-cyan-500/15 text-cyan-400' :
                  item.type === 'seminar' ? 'bg-emerald-500/15 text-emerald-400' :
                  'bg-indigo-500/15 text-indigo-400'
                }`}>{item.type}</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Grades */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="neo-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Recent Grades</h3>
          </div>
          <div className="space-y-3">
            {recentGrades.map((grade, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{grade.subject}</p>
                  <div className="mt-1.5 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${grade.score}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: grade.color }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-white">{grade.grade}</span>
                  <p className="text-[10px] text-slate-500">{grade.score}/100</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Assignments */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="neo-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">Assignments</h3>
          </div>
          <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">View All →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {assignments.map((item, i) => {
            const status = statusColors[item.status];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55 + i * 0.08 }}
                className="p-3.5 rounded-xl bg-slate-800/20 border border-slate-700/20 hover:border-slate-600/30 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">{item.title}</p>
                  {item.status === 'submitted' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  ) : item.priority === 'high' ? (
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                  ) : null}
                </div>
                <p className="text-xs text-slate-500 mb-2">{item.subject}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${status.bg} ${status.text}`}>
                    {status.label}
                  </span>
                  <span className="text-[10px] text-slate-600">Due: {item.deadline}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
