import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users, GraduationCap, DollarSign, TrendingUp, Award, AlertTriangle,
  Activity, BarChart3, Target, Brain, Zap, ArrowUpRight, ArrowDownRight,
  Building2, Briefcase, BookOpen, Clock
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Radar, PieChart, Pie, Cell
} from 'recharts';

// Animated counter hook
function useAnimatedCounter(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function StatCard({ title, value, suffix, icon: Icon, trend, trendValue, color, delay }: {
  title: string; value: number; suffix?: string; icon: any; trend: 'up' | 'down' | 'stable';
  trendValue: string; color: string; delay: number;
}) {
  const animatedValue = useAnimatedCounter(value);
  const colorMap: Record<string, string> = {
    indigo: 'from-indigo-500 to-indigo-600',
    emerald: 'from-emerald-500 to-emerald-600',
    violet: 'from-violet-500 to-violet-600',
    amber: 'from-amber-500 to-amber-600',
    cyan: 'from-cyan-500 to-cyan-600',
    rose: 'from-rose-500 to-rose-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="neo-card p-5 relative overflow-hidden group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center shadow-lg`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${
          trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-slate-400'
        }`}>
          {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trendValue}
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-800 mb-0.5">
        {suffix === '₹' && '₹'}{animatedValue.toLocaleString()}{suffix === '%' && '%'}
      </p>
      <p className="text-xs text-slate-500">{title}</p>
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${colorMap[color]} blur-xl -z-10`} style={{ opacity: 0.05 }} />
    </motion.div>
  );
}

export default function ChairmanDashboard() {
  const revenueData = [
    { month: 'Jan', revenue: 32, target: 35 },
    { month: 'Feb', revenue: 38, target: 35 },
    { month: 'Mar', revenue: 41, target: 40 },
    { month: 'Apr', revenue: 39, target: 40 },
    { month: 'May', revenue: 45, target: 42 },
    { month: 'Jun', revenue: 42, target: 42 },
    { month: 'Jul', revenue: 36, target: 38 },
    { month: 'Aug', revenue: 52, target: 45 },
    { month: 'Sep', revenue: 48, target: 45 },
    { month: 'Oct', revenue: 41, target: 40 },
    { month: 'Nov', revenue: 37, target: 38 },
    { month: 'Dec', revenue: 45, target: 42 },
  ];

  const departmentHealth = [
    { subject: 'CS', score: 95, fullMark: 100 },
    { subject: 'ECE', score: 88, fullMark: 100 },
    { subject: 'ME', score: 82, fullMark: 100 },
    { subject: 'CE', score: 79, fullMark: 100 },
    { subject: 'BBA', score: 91, fullMark: 100 },
    { subject: 'Arts', score: 86, fullMark: 100 },
    { subject: 'Science', score: 90, fullMark: 100 },
    { subject: 'Law', score: 93, fullMark: 100 },
  ];

  const admissionFunnel = [
    { name: 'Inquiries', value: 12400, fill: '#6366f1' },
    { name: 'Applications', value: 8200, fill: '#8b5cf6' },
    { name: 'Shortlisted', value: 6100, fill: '#a78bfa' },
    { name: 'Admitted', value: 4850, fill: '#c4b5fd' },
    { name: 'Enrolled', value: 4600, fill: '#ddd6fe' },
  ];

  const riskIndicators = [
    { label: 'Fee Defaulters', value: 127, severity: 'warning', icon: DollarSign, trend: '+12' },
    { label: 'Low Attendance', value: 89, severity: 'danger', icon: AlertTriangle, trend: '+5' },
    { label: 'Faculty Shortage', value: 3, severity: 'info', icon: Users, trend: '0' },
    { label: 'Pending Complaints', value: 15, severity: 'warning', icon: Activity, trend: '-3' },
  ];

  const recentActivity = [
    { action: 'New admission batch processed', user: 'Admission Office', time: '2 min ago', type: 'admission', icon: '📋' },
    { action: 'Quarterly financial report generated', user: 'Finance Dept', time: '15 min ago', type: 'finance', icon: '💰' },
    { action: 'Faculty performance reviews completed', user: 'HR Department', time: '1 hr ago', type: 'hr', icon: '👨‍🏫' },
    { action: 'New placement drive — TCS', user: 'Placement Cell', time: '2 hr ago', type: 'placement', icon: '💼' },
    { action: 'Library inventory audit completed', user: 'Library', time: '3 hr ago', type: 'library', icon: '📚' },
  ];

  const aiRecommendations = [
    { title: 'Increase CS Faculty', description: 'Student-faculty ratio in CS is 19:1, above optimal 15:1. Consider hiring 3 more faculty.', priority: 'high', icon: Brain },
    { title: 'Fee Collection Drive', description: '127 students have pending fees > 30 days. Automated reminder recommended.', priority: 'medium', icon: DollarSign },
    { title: 'Placement Readiness', description: '23% of final-year students lack required certifications. Recommend skill workshops.', priority: 'high', icon: Briefcase },
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
            <Target className="w-6 h-6 text-indigo-400" />
            Mission Control
          </h1>
          <p className="text-sm text-slate-500 mt-1">Real-time institutional overview • {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
          <span className="text-xs text-slate-600">Last updated: just now</span>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Total Students" value={4850} icon={GraduationCap} trend="up" trendValue="+8.2%" color="indigo" delay={0.1} />
        <StatCard title="Total Faculty" value={312} icon={Users} trend="up" trendValue="+3.1%" color="violet" delay={0.15} />
        <StatCard title="Revenue (L)" value={456} suffix="₹" icon={DollarSign} trend="up" trendValue="+12.5%" color="emerald" delay={0.2} />
        <StatCard title="Placement Rate" value={94} suffix="%" icon={Briefcase} trend="up" trendValue="+2.3%" color="cyan" delay={0.25} />
        <StatCard title="Admission Rate" value={87} suffix="%" icon={BookOpen} trend="down" trendValue="-1.2%" color="amber" delay={0.3} />
        <StatCard title="NAAC Score" value={3.41} suffix="" icon={Award} trend="up" trendValue="+0.05" color="rose" delay={0.35} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="neo-card p-5 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Revenue Overview</h3>
              <p className="text-xs text-slate-500">Monthly revenue vs target (in Lakhs)</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-700">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-500" /> Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-300" /> Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '12px' }}
                labelStyle={{ color: '#0f172a' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revenueGradient)" />
              <Area type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Department Health Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="neo-card p-5"
        >
          <h3 className="text-sm font-semibold text-slate-800 mb-1">Department Health</h3>
          <p className="text-xs text-slate-500 mb-3">Overall performance scores</p>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={departmentHealth}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#e2e8f0" fontSize={9} />
              <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Risk Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="neo-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-slate-800">Risk Indicators</h3>
          </div>
          <div className="space-y-3">
            {riskIndicators.map((risk, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  risk.severity === 'danger' ? 'bg-rose-500/15 text-rose-400' :
                  risk.severity === 'warning' ? 'bg-amber-500/15 text-amber-400' :
                  'bg-cyan-500/15 text-cyan-400'
                }`}>
                  <risk.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{risk.label}</p>
                  <p className="text-xs text-slate-500">{risk.trend} from last month</p>
                </div>
                <span className={`text-lg font-bold ${
                  risk.severity === 'danger' ? 'text-rose-400' :
                  risk.severity === 'warning' ? 'text-amber-400' :
                  'text-cyan-400'
                }`}>{risk.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="neo-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-semibold text-slate-800">AI Recommendations</h3>
            <span className="ml-auto text-[10px] bg-violet-50 text-violet-600 px-2 py-0.5 rounded-full border border-violet-100">AI Powered</span>
          </div>
          <div className="space-y-3">
            {aiRecommendations.map((rec, i) => (
              <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-violet-300 transition-all cursor-pointer group">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-violet-500/15 flex items-center justify-center mt-0.5">
                    <rec.icon className="w-3.5 h-3.5 text-violet-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-800">{rec.title}</p>
                      <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                        rec.priority === 'high' ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-amber-50 text-amber-600 border border-amber-200'
                      }`}>{rec.priority}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="neo-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-emerald-500" />
            <h3 className="text-sm font-semibold text-slate-800">Live Activity</h3>
            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg mt-0.5">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 leading-snug">{item.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-500">{item.user}</span>
                    <span className="text-[10px] text-slate-600">•</span>
                    <span className="text-[10px] text-slate-600 flex items-center gap-1">
                      <Clock className="w-2.5 h-2.5" />{item.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
