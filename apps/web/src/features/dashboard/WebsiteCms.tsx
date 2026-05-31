import { Link } from 'react-router-dom';
import { 
  Globe, MonitorPlay, Sparkles, BookOpen, Building2, Crown, 
  Trophy, MessageSquareQuote, CalendarDays, FileBarChart, ArrowRight 
} from 'lucide-react';
import { motion } from 'framer-motion';

const cmsModules = [
  { title: 'Hero Slider', description: 'Manage home page animated sliders', icon: MonitorPlay, path: '/dashboard/hero-mgmt', color: 'from-blue-500 to-indigo-600' },
  { title: 'About College', description: 'Update about section and statistics', icon: Sparkles, path: '/dashboard/about-mgmt', color: 'from-emerald-500 to-teal-600' },
  { title: 'Teaching Staff', description: 'Manage faculty by department', icon: BookOpen, path: '/dashboard/faculty-mgmt', color: 'from-blue-500 to-cyan-600' },
  { title: 'Courses', description: 'Manage department courses', icon: BookOpen, path: '/dashboard/courses-mgmt', color: 'from-amber-500 to-orange-600' },
  { title: 'Facilities', description: 'Update campus facilities images', icon: Building2, path: '/dashboard/facilities-mgmt', color: 'from-rose-500 to-pink-600' },
  { title: 'Chairman Message', description: 'Update Chairman profile and message', icon: Crown, path: '/dashboard/chairman-msg', color: 'from-purple-500 to-fuchsia-600' },
  { title: 'Board of Management', description: 'Manage board members and co-founders', icon: Crown, path: '/dashboard/management-mgmt', color: 'from-pink-500 to-rose-600' },
  { title: 'Student Results', description: 'Manage individual student toppers', icon: Trophy, path: '/dashboard/results-mgmt', color: 'from-cyan-500 to-blue-600' },
  { title: 'Batch Results', description: 'Manage aggregate year performance', icon: FileBarChart, path: '/dashboard/batch-results', color: 'from-indigo-500 to-violet-600' },
  { title: 'Testimonials', description: 'Manage alumni testimonials', icon: MessageSquareQuote, path: '/dashboard/testimonials-mgmt', color: 'from-sky-500 to-blue-600' },
  { title: 'Events', description: 'Manage upcoming campus events', icon: CalendarDays, path: '/dashboard/events-mgmt', color: 'from-orange-500 to-red-600' },
];

export default function WebsiteCms() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300 } }
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
          <Globe className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Website CMS Overview</h1>
          <p className="text-slate-500 text-sm">Manage all public-facing content on the college website</p>
        </div>
      </div>

      <div className="w-full h-[1px] bg-slate-200 my-8"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {cmsModules.map((module) => (
          <motion.div key={module.path} variants={itemVariants}>
            <Link 
              to={module.path}
              className="group block h-full bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-indigo-300 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${module.color} opacity-5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150`}></div>
              
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center mb-6 shadow-md text-white`}>
                <module.icon className="w-6 h-6" />
              </div>
              
              <h2 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                {module.title}
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                {module.description}
              </p>
              
              <div className="flex items-center text-sm font-semibold text-indigo-600">
                Manage Content 
                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
