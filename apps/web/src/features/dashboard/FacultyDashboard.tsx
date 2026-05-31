import { motion } from 'framer-motion';
import {
  BookOpen, Users, ClipboardCheck, FileText, Calendar, TrendingUp,
  ChevronRight, Award, AlertTriangle, Clock, CheckCircle, XCircle,
  GraduationCap, Beaker, BookMarked
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function FacultyDashboard() {
  const classes = [
    { time: '09:00', subject: 'Machine Learning', section: 'CS-A', room: 'CS-301', students: 62, attendanceMarked: false, color: '#6366f1' },
    { time: '11:30', subject: 'ML Lab', section: 'CS-A', room: 'Lab-4', students: 32, attendanceMarked: false, color: '#06b6d4' },
    { time: '14:00', subject: 'Deep Learning', section: 'CS-B', room: 'CS-205', students: 55, attendanceMarked: true, color: '#8b5cf6' },
  ];

  const performanceData = [
    { name: 'ML (A)', avg: 78, attendance: 89 },
    { name: 'ML Lab', avg: 82, attendance: 95 },
    { name: 'DL (B)', avg: 74, attendance: 85 },
  ];

  const submissions = [
    { assignment: 'ML Model Report', subject: 'Machine Learning', submitted: 45, total: 62, deadline: 'Jun 2' },
    { assignment: 'DL Research Paper', subject: 'Deep Learning', submitted: 38, total: 55, deadline: 'Jun 5' },
  ];

  const announcements = [
    { title: 'Department Meeting — Friday 3 PM', date: 'May 30', priority: 'high', icon: '📋' },
    { title: 'Research Grant Application Deadline', date: 'Jun 15', priority: 'medium', icon: '🔬' },
    { title: 'Faculty Development Program — AI Workshop', date: 'Jun 20', priority: 'low', icon: '🎓' },
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
          Welcome, Prof. Arun Patel 👨‍🏫
        </h1>
        <p className="text-sm text-slate-500 mt-1">Associate Professor • Computer Science • Machine Learning & AI</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Students', value: '149', icon: Users, color: 'indigo' },
          { label: 'Classes Today', value: '3', icon: BookOpen, color: 'violet' },
          { label: 'Avg Attendance', value: '89.5%', icon: ClipboardCheck, color: 'emerald' },
          { label: 'At-Risk Students', value: '8', icon: AlertTriangle, color: 'amber' },
          { label: 'Research Papers', value: '24', icon: Beaker, color: 'cyan' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="neo-card p-4"
          >
            <div className={`w-9 h-9 rounded-xl bg-${stat.color === 'indigo' ? 'indigo' : stat.color === 'violet' ? 'violet' : stat.color === 'emerald' ? 'emerald' : stat.color === 'amber' ? 'amber' : 'cyan'}-500/15 flex items-center justify-center mb-3`}
              style={{
                backgroundColor: stat.color === 'indigo' ? 'rgba(99,102,241,0.15)' :
                  stat.color === 'violet' ? 'rgba(139,92,246,0.15)' :
                  stat.color === 'emerald' ? 'rgba(16,185,129,0.15)' :
                  stat.color === 'amber' ? 'rgba(245,158,11,0.15)' :
                  'rgba(6,182,212,0.15)'
              }}
            >
              <stat.icon className="w-4.5 h-4.5" style={{
                color: stat.color === 'indigo' ? '#818cf8' :
                  stat.color === 'violet' ? '#a78bfa' :
                  stat.color === 'emerald' ? '#34d399' :
                  stat.color === 'amber' ? '#fbbf24' :
                  '#22d3ee'
              }} />
            </div>
            <p className="text-xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Today's Classes */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="neo-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-semibold text-white">Today's Classes</h3>
            </div>
          </div>
          <div className="space-y-3">
            {classes.map((cls, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
              >
                <div className="text-center min-w-[50px]">
                  <span className="text-sm font-semibold text-white">{cls.time}</span>
                </div>
                <div className="w-1 h-12 rounded-full" style={{ backgroundColor: cls.color }} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{cls.subject}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Section {cls.section} • Room {cls.room} • {cls.students} students</p>
                </div>
                <button className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  cls.attendanceMarked
                    ? 'bg-emerald-500/15 text-emerald-400 cursor-default'
                    : 'bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25 cursor-pointer'
                }`}>
                  {cls.attendanceMarked ? (
                    <><CheckCircle className="w-3.5 h-3.5" /> Marked</>
                  ) : (
                    <><ClipboardCheck className="w-3.5 h-3.5" /> Mark Attendance</>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Announcements */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="neo-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <BookMarked className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">Announcements</h3>
          </div>
          <div className="space-y-3">
            {announcements.map((ann, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-800/20 border border-slate-700/20 hover:border-slate-600/30 transition-all cursor-pointer">
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">{ann.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{ann.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{ann.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Charts + Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Performance Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="neo-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Class Performance</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#475569" fontSize={11} />
              <YAxis stroke="#475569" fontSize={11} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="avg" fill="#6366f1" radius={[4, 4, 0, 0]} name="Avg Score" />
              <Bar dataKey="attendance" fill="#10b981" radius={[4, 4, 0, 0]} name="Attendance %" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Submission Tracker */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="neo-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-semibold text-white">Submission Tracker</h3>
          </div>
          <div className="space-y-4">
            {submissions.map((sub, i) => {
              const progress = Math.round((sub.submitted / sub.total) * 100);
              return (
                <div key={i} className="p-3 rounded-xl bg-slate-800/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-white">{sub.assignment}</p>
                    <span className="text-xs text-slate-500">Due: {sub.deadline}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{sub.subject}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                      />
                    </div>
                    <span className="text-xs font-medium text-white">{sub.submitted}/{sub.total}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Research Stats */}
          <div className="mt-4 pt-4 border-t border-slate-700/20">
            <h4 className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">Research Activity</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'PhD Students', value: '4', icon: GraduationCap },
                { label: 'Active Projects', value: '3', icon: Beaker },
                { label: 'Citations', value: '342', icon: BookOpen },
                { label: 'h-Index', value: '12', icon: Award },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-800/30">
                  <item.icon className="w-3.5 h-3.5 text-slate-500" />
                  <div>
                    <p className="text-xs font-semibold text-white">{item.value}</p>
                    <p className="text-[9px] text-slate-600">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
