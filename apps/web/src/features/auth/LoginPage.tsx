import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { setCredentials } from '@/store/slices/authSlice';
import api from '@/lib/api';
import {
  GraduationCap,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Globe,
  Users,
  BookOpen,
  Bot,
} from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.success) {
        dispatch(setCredentials(data.data));
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { label: 'Chairman', email: 'chairman@sanmarga.edu', icon: '👔' },
    { label: 'Faculty', email: 'faculty@sanmarga.edu', icon: '👨‍🏫' },
    { label: 'Student', email: 'student@sanmarga.edu', icon: '🎓' },
    { label: 'Admin', email: 'admin@sanmarga.edu', icon: '⚙️' },
  ];

  const features = [
    { icon: Shield, label: 'Enterprise Security', desc: 'MFA & RBAC' },
    { icon: Bot, label: 'AI-Powered', desc: 'Smart Campus' },
    { icon: Globe, label: 'Digital Twin', desc: 'Virtual Campus' },
    { icon: Zap, label: 'Real-Time', desc: 'Live Updates' },
    { icon: Users, label: '14 User Roles', desc: 'Custom Dashboards' },
    { icon: BookOpen, label: 'Smart LMS', desc: 'Adaptive Learning' },
  ];

  return (
    <div className="min-h-screen flex gradient-bg relative overflow-hidden">
      {/* Aurora Effect */}
      <div className="aurora" />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: `rgba(99, 102, 241, ${Math.random() * 0.3 + 0.1})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Left Side — Branding & Features */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="hidden lg:flex flex-col justify-center flex-1 px-16 xl:px-24 relative z-10"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              EDUVERSE X
            </h1>
            <p className="text-xs text-indigo-300/70 font-medium tracking-widest uppercase">
              University OS
            </p>
          </div>
        </div>

        {/* Hero Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl xl:text-6xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="text-white">The Future of</span>
          <br />
          <span className="gradient-text">University Management</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg text-slate-400 mb-12 max-w-xl leading-relaxed"
        >
          AI-Powered Autonomous Operating System for the modern university — 
          integrating CMS, LMS, ERP, Analytics, and Digital Twin into one unified platform.
        </motion.p>

        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 max-w-lg"
        >
          {features.map((feat, i) => (
            <motion.div
              key={feat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="glass rounded-xl p-4 text-center group hover:border-indigo-500/30 transition-all duration-300"
            >
              <feat.icon className="w-6 h-6 text-indigo-400 mx-auto mb-2 group-hover:text-indigo-300 transition-colors" />
              <p className="text-xs font-semibold text-white mb-0.5">{feat.label}</p>
              <p className="text-[10px] text-slate-500">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Right Side — Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex items-center justify-center w-full lg:w-[520px] xl:w-[580px] p-6 lg:p-12 relative z-10"
      >
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">EDUVERSE X</h1>
              <p className="text-[10px] text-indigo-300/70 tracking-widest uppercase">University OS</p>
            </div>
          </div>

          {/* Login Card */}
          <div className="glass-strong rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-bold text-white">Welcome Back</h3>
            </div>
            <p className="text-sm text-slate-400 mb-8">Sign in to your EDUVERSE X account</p>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@sanmarga.edu"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-sm"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-12 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                id="login-submit"
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm 
                  hover:from-indigo-500 hover:to-purple-500 hover:shadow-lg hover:shadow-indigo-500/25 
                  active:scale-[0.98] transition-all duration-200 
                  disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center justify-center gap-2 relative overflow-hidden group"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 border-t border-slate-700/50" />
              <span className="px-3 text-xs text-slate-500">Demo Accounts</span>
              <div className="flex-1 border-t border-slate-700/50" />
            </div>

            {/* Demo Account Quick Login */}
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword('admin123');
                    setError('');
                  }}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-800/40 border border-slate-700/30 
                    hover:bg-slate-700/40 hover:border-indigo-500/20 text-sm text-slate-300 
                    hover:text-white transition-all duration-200"
                >
                  <span className="text-base">{account.icon}</span>
                  <span className="font-medium text-xs">{account.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-slate-600 mt-6">
            Powered by <span className="text-indigo-400 font-semibold">EDUVERSE X</span> • AI University OS
          </p>
        </div>
      </motion.div>
    </div>
  );
}
