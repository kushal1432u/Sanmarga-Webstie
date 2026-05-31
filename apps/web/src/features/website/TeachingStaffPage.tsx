import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Loader2, Atom, FlaskConical, Calculator, Microscope, 
  Monitor, Cpu, Languages, Activity, Users, BookOpen,
  GraduationCap, Briefcase, HeartHandshake
} from 'lucide-react';
import api from '../../lib/api';

const KannadaLanguageIcon = ({ className, strokeWidth = 2, ...props }: any) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className} 
      {...props}
    >
      <text 
        x="12" 
        y="11" 
        fill="currentColor" 
        stroke="none" 
        fontSize="12px" 
        fontFamily="sans-serif"
        fontWeight="bold"
        textAnchor="middle"
      >
        Aa
      </text>
      <text 
        x="12" 
        y="22" 
        fill="currentColor" 
        stroke="none" 
        fontSize="11px" 
        fontFamily="sans-serif"
        fontWeight="bold"
        textAnchor="middle"
      >
        ಅ ಕ
      </text>
    </svg>
  );
};

const getIconForDepartment = (dept: string) => {
  const d = dept.toLowerCase();
  if (d.includes('physics')) return Atom;
  if (d.includes('chem')) return FlaskConical;
  if (d.includes('math')) return Calculator;
  if (d.includes('bio')) return Microscope;
  if (d.includes('comput') || d.includes('cs')) return Monitor;
  if (d.includes('electronic')) return Cpu;
  if (d.includes('language') || d.includes('english') || d.includes('kannada') || d.includes('hindi') || d.includes('literature')) return KannadaLanguageIcon;
  if (d.includes('physical') || d.includes('sports')) return Activity;
  if (d.includes('commerce') || d.includes('account')) return BookOpen;
  return Users;
};

export default function TeachingStaffPage() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [activeTab, setActiveTab] = useState<'teaching' | 'non-teaching' | 'supporting'>('teaching');
  const [activeDepartment, setActiveDepartment] = useState('');

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const { data } = await api.get('/website/faculty?active=true');
        const sorted = (data.data || []).map((f: any) => ({
          ...f,
          staffType: f.staffType || 'teaching' // Fallback for old data
        })).sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
        
        setFaculty(sorted);
        
        // Default to first department in teaching
        const teachingStaff = sorted.filter((f: any) => f.staffType === 'teaching');
        const depts = [...new Set(teachingStaff.map((f: any) => f.department))];
        if (depts.length > 0) setActiveDepartment(depts[0] as string);
      } catch (err) {
        console.error('Failed to fetch faculty', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const teachingStaff = faculty.filter(f => f.staffType === 'teaching');
  const nonTeachingStaff = faculty.filter(f => f.staffType === 'non-teaching');
  const supportingStaff = faculty.filter(f => f.staffType === 'supporting');

  const departments = [...new Set(teachingStaff.map(f => f.department))];
  const activeTeachingFaculty = teachingStaff.filter(f => f.department === activeDepartment);

  // Helper to render staff cards
  const renderGrid = (staffList: any[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {staffList.map((member, idx) => (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          key={member._id || idx} 
          className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
        >
          <div className="w-full h-[280px] bg-slate-100 relative overflow-hidden">
            {member.image ? (
              <img 
                src={member.image} 
                alt={member.name}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                <Users className="w-12 h-12 mb-2 opacity-50" />
                <span className="text-sm font-medium">No Photo</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <div className="p-6 text-center bg-white relative z-10">
            <h3 className="text-xl font-bold text-slate-800 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              {member.name}
            </h3>
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
              {member.designation}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="bg-[#f8f9fa] min-h-screen">
      
      {/* ═══ HERO SECTION ═══ */}
      <section className="relative w-full pt-28 pb-16 bg-slate-900 overflow-hidden flex flex-col items-center justify-center min-h-[40vh]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1920&q=80" 
            alt="Faculty Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" 
            style={{ fontFamily: 'var(--font-display)' }}
          >
            We the faculty <br className="hidden md:block"/>
            <span className="text-indigo-400 font-serif font-normal italic tracking-wide text-3xl md:text-5xl">of Sanmarga PU College</span>
          </motion.h1>
        </div>
      </section>

      {/* ═══ STATS STRIP ═══ */}
      <div className="bg-[#4a423e] w-full shadow-xl relative z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-around py-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="w-full md:w-1/3 flex flex-col items-center py-4 md:py-0">
              <span className="text-4xl font-bold text-white mb-2">{teachingStaff.length}</span>
              <span className="text-slate-300 font-semibold tracking-widest uppercase text-sm flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-indigo-400" /> Teaching Staff
              </span>
            </div>
            <div className="w-full md:w-1/3 flex flex-col items-center py-4 md:py-0">
              <span className="text-4xl font-bold text-white mb-2">{nonTeachingStaff.length}</span>
              <span className="text-slate-300 font-semibold tracking-widest uppercase text-sm flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-400" /> Non-Teaching Staff
              </span>
            </div>
            <div className="w-full md:w-1/3 flex flex-col items-center py-4 md:py-0">
              <span className="text-4xl font-bold text-white mb-2">{supportingStaff.length}</span>
              <span className="text-slate-300 font-semibold tracking-widest uppercase text-sm flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-rose-400" /> Supporting Dept
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ MAIN CONTENT ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Main Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('teaching')}
            className={`px-8 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg ${
              activeTab === 'teaching' 
                ? 'bg-indigo-600 text-white shadow-indigo-500/30 -translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Teaching Staff
          </button>
          <button
            onClick={() => setActiveTab('non-teaching')}
            className={`px-8 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg ${
              activeTab === 'non-teaching' 
                ? 'bg-emerald-600 text-white shadow-emerald-500/30 -translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Non-Teaching
          </button>
          <button
            onClick={() => setActiveTab('supporting')}
            className={`px-8 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg ${
              activeTab === 'supporting' 
                ? 'bg-rose-600 text-white shadow-rose-500/30 -translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            Supporting Dept
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* TEACHING STAFF VIEW */}
            {activeTab === 'teaching' && (
              <div>
                {departments.length > 0 ? (
                  <>
                    {/* Department Icon Tabs */}
                    <div className="flex flex-nowrap items-center gap-4 mb-16 border-b border-slate-200 pb-8 px-4 overflow-x-auto before:content-[''] before:m-auto after:content-[''] after:m-auto [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
                      {departments.map((dept: any) => {
                        const Icon = getIconForDepartment(dept);
                        const isActive = activeDepartment === dept;
                        return (
                          <button
                            key={dept}
                            onClick={() => setActiveDepartment(dept)}
                            className="flex flex-col items-center gap-3 p-4 group outline-none"
                          >
                            <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                              isActive 
                                ? 'bg-indigo-600 text-white shadow-indigo-500/30 scale-110' 
                                : 'bg-white text-indigo-600 border border-slate-200 group-hover:bg-indigo-50 group-hover:scale-105'
                            }`}>
                              <Icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                            </div>
                            <span className={`text-xs font-bold uppercase tracking-wider transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                              {dept}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <h2 className="text-3xl text-center text-slate-800 uppercase tracking-widest font-semibold mb-12" style={{ fontFamily: 'var(--font-display)' }}>
                      {activeDepartment}
                    </h2>

                    {renderGrid(activeTeachingFaculty)}
                  </>
                ) : (
                  <div className="text-center py-20 text-slate-500">
                    <Users className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg">No teaching staff added yet.</p>
                  </div>
                )}
              </div>
            )}

            {/* NON-TEACHING STAFF VIEW */}
            {activeTab === 'non-teaching' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl text-slate-800 uppercase tracking-widest font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Non-Teaching Staff
                  </h2>
                  <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                </div>

                {nonTeachingStaff.length > 0 ? (
                  renderGrid(nonTeachingStaff)
                ) : (
                  <div className="text-center py-20 text-slate-500">
                    <Briefcase className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg">No non-teaching staff added yet.</p>
                  </div>
                )}
              </div>
            )}

            {/* SUPPORTING DEPT VIEW */}
            {activeTab === 'supporting' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl text-slate-800 uppercase tracking-widest font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Supporting Department
                  </h2>
                  <div className="w-24 h-1 bg-rose-500 mx-auto rounded-full"></div>
                </div>

                {supportingStaff.length > 0 ? (
                  renderGrid(supportingStaff)
                ) : (
                  <div className="text-center py-20 text-slate-500">
                    <HeartHandshake className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p className="text-lg">No supporting department staff added yet.</p>
                  </div>
                )}
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
