import { Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store/store';
import { toggleSidebar, setSidebarOpen, toggleAiPanel } from '@/store/slices/uiSlice';
import { logout } from '@/store/slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, GraduationCap, Users, BookOpen, Calendar, ClipboardCheck,
  FileText, BarChart3, Building2, Library, DollarSign, BriefcaseBusiness,
  Bell, Settings, LogOut, Menu, X, Search, Bot, Moon, Sun, ChevronLeft,
  Home, UserCircle, MessageSquare, Globe, Sparkles, Crown, Trophy,
  MessageSquareQuote, CalendarDays, MonitorPlay, FileBarChart
} from 'lucide-react';

const roleNavItems: Record<string, Array<{ label: string; icon: any; path: string; badge?: number }>> = {
  chairman: [
    { label: 'Command Center', icon: LayoutDashboard, path: '/dashboard/chairman' },
    { label: 'Departments', icon: Building2, path: '/dashboard/departments' },
    { label: 'Faculty', icon: Users, path: '/dashboard/faculty-mgmt' },
    { label: 'Students', icon: GraduationCap, path: '/dashboard/students' },
    { label: 'Academics', icon: BookOpen, path: '/dashboard/academics' },
    { label: 'Finance', icon: DollarSign, path: '/dashboard/finance' },
    { label: 'Placements', icon: BriefcaseBusiness, path: '/dashboard/placements' },
    { label: 'Analytics', icon: BarChart3, path: '/dashboard/analytics' },
    { label: 'Website CMS', icon: Globe, path: '/dashboard/cms' },
    { label: 'Batch Results', icon: FileBarChart, path: '/dashboard/batch-results' },
    { label: 'Hero Slider', icon: MonitorPlay, path: '/dashboard/hero-mgmt' },
    { label: 'About College', icon: Sparkles, path: '/dashboard/about-mgmt' },
    { label: 'Courses', icon: BookOpen, path: '/dashboard/courses-mgmt' },
    { label: 'Facilities', icon: Building2, path: '/dashboard/facilities-mgmt' },
    { label: 'Management', icon: Crown, path: '/dashboard/management-mgmt' },
    { label: 'Results', icon: Trophy, path: '/dashboard/results-mgmt' },
    { label: 'Testimonials', icon: MessageSquareQuote, path: '/dashboard/testimonials-mgmt' },
    { label: 'Events', icon: CalendarDays, path: '/dashboard/events-mgmt' },
    { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ],
  super_admin: [
    { label: 'Command Center', icon: LayoutDashboard, path: '/dashboard/chairman' },
    { label: 'Departments', icon: Building2, path: '/dashboard/departments' },
    { label: 'Users', icon: Users, path: '/dashboard/users' },
    { label: 'Website CMS', icon: Globe, path: '/dashboard/cms' },
    { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ],
  faculty: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/faculty' },
    { label: 'My Classes', icon: BookOpen, path: '/dashboard/classes' },
    { label: 'Attendance', icon: ClipboardCheck, path: '/dashboard/attendance' },
    { label: 'Assessments', icon: FileText, path: '/dashboard/assessments' },
    { label: 'Timetable', icon: Calendar, path: '/dashboard/timetable' },
    { label: 'Students', icon: GraduationCap, path: '/dashboard/my-students' },
    { label: 'Library', icon: Library, path: '/dashboard/library' },
  ],
  student: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/student' },
    { label: 'Courses', icon: BookOpen, path: '/dashboard/courses' },
    { label: 'Attendance', icon: ClipboardCheck, path: '/dashboard/attendance' },
    { label: 'Assignments', icon: FileText, path: '/dashboard/assignments' },
    { label: 'Exams', icon: FileText, path: '/dashboard/exams' },
    { label: 'Timetable', icon: Calendar, path: '/dashboard/timetable' },
    { label: 'Library', icon: Library, path: '/dashboard/library' },
    { label: 'Placements', icon: BriefcaseBusiness, path: '/dashboard/placements' },
  ],
  hod: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/faculty' },
    { label: 'Department', icon: Building2, path: '/dashboard/department' },
    { label: 'Faculty', icon: Users, path: '/dashboard/dept-faculty' },
    { label: 'Students', icon: GraduationCap, path: '/dashboard/dept-students' },
    { label: 'Attendance', icon: ClipboardCheck, path: '/dashboard/attendance' },
    { label: 'Analytics', icon: BarChart3, path: '/dashboard/analytics' },
  ],
};

export default function AppShell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { sidebarCollapsed, sidebarOpen, aiPanelOpen } = useSelector((state: RootState) => state.ui);

  const navItems = roleNavItems[user?.role || 'student'] || roleNavItems.student;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden md:flex flex-col sidebar fixed top-0 left-0 h-screen z-[var(--z-sidebar)]"
      >
        {/* Logo */}
        <div className="flex items-center px-4 h-24 border-b border-slate-200">
          {!sidebarCollapsed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center py-2"
            >
              <img src="/logo.png" alt="Sanmarg Logo" className="h-16 w-auto object-contain scale-110 origin-left" />
            </motion.div>
          ) : (
            <div className="w-9 h-9 flex items-center justify-center font-bold text-slate-800 text-xl border-2 border-slate-200 rounded-lg">
              S
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="sidebar-item"
              title={sidebarCollapsed ? item.label : undefined}
            >
              <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
              {!sidebarCollapsed && item.badge && (
                <span className="ml-auto text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="px-3 py-3 border-t border-slate-200 space-y-1">
          <button onClick={() => dispatch(toggleSidebar())} className="sidebar-item w-full">
            <ChevronLeft className={`w-[18px] h-[18px] transition-transform ${sidebarCollapsed ? 'rotate-180' : ''}`} />
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
          <button onClick={handleLogout} className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
            <LogOut className="w-[18px] h-[18px]" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => dispatch(setSidebarOpen(false))}
              className="fixed inset-0 bg-black/60 z-[45] md:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 h-screen w-[280px] sidebar z-[50] md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <h1 className="text-sm font-bold text-slate-800">EDUVERSE X</h1>
                </div>
                <button onClick={() => dispatch(setSidebarOpen(false))} className="text-slate-500 hover:text-slate-800">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                  <Link key={item.path} to={item.path} className="sidebar-item" onClick={() => dispatch(setSidebarOpen(false))}>
                    <item.icon className="w-[18px] h-[18px]" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: typeof window !== 'undefined' && window.innerWidth >= 768 ? (sidebarCollapsed ? 72 : 260) : 0 }}
      >
        {/* Top Bar */}
        <header className="h-16 glass-strong flex items-center justify-between px-4 md:px-6 sticky top-0 z-[var(--z-topbar)] border-b border-slate-200">
          {/* Left */}
          <div className="flex items-center gap-3">
            <button onClick={() => dispatch(setSidebarOpen(true))} className="md:hidden text-slate-500 hover:text-slate-800">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 w-64">
              <Search className="w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search anything..."
                className="bg-transparent border-none outline-none text-sm text-slate-800 placeholder:text-slate-500 w-full"
              />
              <kbd className="text-[10px] text-slate-500 bg-white border border-slate-200 px-1.5 py-0.5 rounded">⌘K</kbd>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch(toggleAiPanel())}
              className={`p-2 rounded-lg transition-all ${
                aiPanelOpen
                  ? 'bg-indigo-500/10 text-indigo-600 shadow-lg shadow-indigo-500/10'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
              }`}
              title="AI Assistant"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2.5 ml-2 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-800 leading-tight">{user?.name}</p>
                <p className="text-[10px] text-slate-500 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-strong border-t border-slate-200 flex items-center justify-around px-2 z-[var(--z-topbar)]">
          <Link to="/dashboard" className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-indigo-600 transition-colors">
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </Link>
          <Link to="/dashboard/courses" className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-indigo-600 transition-colors">
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px]">Courses</span>
          </Link>
          <button
            onClick={() => dispatch(toggleAiPanel())}
            className="flex flex-col items-center gap-0.5 text-indigo-600"
          >
            <div className="w-10 h-10 -mt-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-[10px]">AI</span>
          </button>
          <Link to="/dashboard/notifications" className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-indigo-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="text-[10px]">Alerts</span>
          </Link>
          <Link to="/dashboard/profile" className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-indigo-600 transition-colors">
            <UserCircle className="w-5 h-5" />
            <span className="text-[10px]">Profile</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
