import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, FlaskConical, Calculator, Microscope, Monitor, Cpu, Languages, Briefcase, Plus, Minus, Loader2 } from 'lucide-react';
import api from '../../lib/api';

const deptIcons: Record<string, any> = {
  'Physics': Atom,
  'Chemistry': FlaskConical,
  'Mathematics': Calculator,
  'Biology': Microscope,
  'Computer Science': Monitor,
  'Electronics': Cpu,
  'Languages': Languages,
  'Commerce': Briefcase,
};

export default function FacultyPage() {
  const [facultyData, setFacultyData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDept, setActiveDept] = useState<string>('');
  const [supportingExpanded, setSupportingExpanded] = useState(true);

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const { data } = await api.get('/website/faculty?active=true');
        if (data.data?.length > 0) {
          setFacultyData(data.data);
          
          // Set initial active department
          const teaching = data.data.filter((f: any) => !['non-teaching', 'supporting'].includes(f.department.toLowerCase()));
          const depts = [...new Set(teaching.map((f: any) => f.department))];
          if (depts.length > 0) setActiveDept(depts[0] as string);
        }
      } catch (err) {
        console.log('Failed to fetch faculty');
      } finally {
        setLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  const nonTeaching = facultyData.filter(f => f.department.toLowerCase() === 'non-teaching');
  const supporting = facultyData.filter(f => f.department.toLowerCase() === 'supporting');
  const teaching = facultyData.filter(f => !['non-teaching', 'supporting'].includes(f.department.toLowerCase()));
  const teachingDepts = [...new Set(teaching.map(f => f.department))];

  // Stats
  const teachingCount = teaching.length;
  const nonTeachingCount = nonTeaching.length;
  // Let's assume Visiting Faculty is part of Teaching but with "Visiting" in designation. For now just hardcode or count.
  const visitingCount = teaching.filter(f => f.designation.toLowerCase().includes('visiting')).length || 14; 

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20 bg-[#ebebeb]">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#ebebeb] min-h-screen pb-20">
      
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Faculty Group" 
            className="w-full h-full object-cover opacity-[0.15] mix-blend-multiply grayscale"
          />
        </div>
        <div className="relative z-10 text-center px-4 w-full max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-[56px] text-slate-800 font-serif mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            We the faculty
          </h1>
          <div className="w-full h-[1px] bg-slate-400 mb-4 max-w-[800px] mx-auto"></div>
          <p className="text-lg md:text-xl text-slate-600 font-serif tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>
            of RV PU College
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="w-full bg-[#433b37] py-8 md:py-12 border-b-4 border-indigo-900">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-white gap-8 md:gap-0">
          
          <div className="text-center w-full md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">{teachingCount > 0 ? teachingCount : 48}</h2>
            <p className="text-sm font-semibold tracking-wider">Teaching Staff</p>
          </div>
          
          <div className="hidden md:block text-2xl font-light text-slate-500">+</div>
          
          <div className="text-center w-full md:w-1/3 border-y border-slate-600 py-6 md:border-none md:py-0">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">{visitingCount}</h2>
            <p className="text-sm font-semibold tracking-wider">Visiting Faculty</p>
          </div>
          
          <div className="hidden md:block text-2xl font-light text-slate-500">+</div>

          <div className="text-center w-full md:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold mb-2">{nonTeachingCount > 0 ? nonTeachingCount : 12}</h2>
            <p className="text-sm font-semibold tracking-wider">Non-Teaching Staff</p>
          </div>

        </div>
      </section>

      {/* Teaching Staff Section */}
      <section className="max-w-7xl mx-auto px-4 pt-16">
        <h3 className="text-xl md:text-2xl text-slate-700 tracking-wider mb-10 font-medium ml-4">Teaching Staff</h3>
        
        {/* Department Icons Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-0 md:justify-start border-b border-slate-300 pb-2 mb-12 overflow-x-auto">
          {teachingDepts.map((dept, idx) => {
            const Icon = deptIcons[dept] || Atom;
            const isActive = activeDept === dept;
            return (
              <button
                key={dept}
                onClick={() => setActiveDept(dept)}
                className={`p-6 transition-all border-r border-slate-300 last:border-r-0 flex items-center justify-center min-w-[100px] ${
                  isActive ? 'bg-white shadow-sm' : 'hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-8 h-8 ${isActive ? 'text-[#3b3c8f]' : 'text-slate-600'}`} strokeWidth={1.5} />
              </button>
            );
          })}
        </div>

        {/* Active Department Content */}
        {activeDept && (
          <div className="mb-20">
            <h4 className="text-center text-xl md:text-2xl text-slate-600 tracking-[0.2em] uppercase mb-12 font-medium">
              {activeDept}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 px-4 md:px-12">
              <AnimatePresence mode="wait">
                {teaching.filter(f => f.department === activeDept).map((faculty) => (
                  <motion.div 
                    key={faculty._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center group cursor-pointer"
                  >
                    <div className="w-full aspect-square bg-slate-200 mb-4 overflow-hidden shadow-sm transition-shadow group-hover:shadow-md">
                      <img 
                        src={faculty.image || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"} 
                        alt={faculty.name}
                        className="w-full h-full object-cover grayscale-[20%] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h5 className="text-[15px] font-semibold text-slate-800 mb-1 tracking-wide">{faculty.name}</h5>
                    {/* According to the mockup, there is no designation under teaching staff names, but we can show it conditionally if needed */}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </section>

      {/* Non-Teaching Staff Section */}
      {(nonTeaching.length > 0 || !loading) && (
        <section className="bg-white py-16 w-full">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-xl md:text-2xl text-slate-700 tracking-wider mb-12 font-medium ml-4 text-center md:text-left">Non-teaching Staffs</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12 px-4 md:px-12">
              {nonTeaching.map((staff) => (
                <div key={staff._id} className="flex flex-col items-center text-center group cursor-pointer">
                  <div className="w-full aspect-square bg-slate-100 mb-4 overflow-hidden shadow-sm transition-shadow group-hover:shadow-md">
                    <img 
                      src={staff.image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"} 
                      alt={staff.name}
                      className="w-full h-full object-cover grayscale-[10%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h5 className="text-[13px] font-semibold text-slate-800 mb-0.5 tracking-wide">{staff.name}</h5>
                  <p className="text-[11px] text-slate-500 font-medium tracking-wide uppercase">{staff.designation}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Supporting Department Section */}
      {(supporting.length > 0 || !loading) && (
        <section className="max-w-7xl mx-auto px-4 pt-16">
          <div className="bg-white shadow-sm">
            
            <button 
              onClick={() => setSupportingExpanded(!supportingExpanded)}
              className="w-full flex items-center justify-between p-6 md:p-8 hover:bg-slate-50 transition-colors"
            >
              <h3 className="text-xl md:text-2xl text-slate-700 tracking-wider font-medium">Supporting Department</h3>
              {supportingExpanded ? (
                <Minus className="w-6 h-6 text-slate-500" strokeWidth={1.5} />
              ) : (
                <Plus className="w-6 h-6 text-slate-500" strokeWidth={1.5} />
              )}
            </button>

            <AnimatePresence>
              {supportingExpanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 md:p-8 pt-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-12">
                    {supporting.map((staff) => (
                      <div key={staff._id} className="flex flex-col items-center text-center group cursor-pointer">
                        <div className="w-full aspect-square bg-slate-100 mb-4 overflow-hidden shadow-sm transition-shadow group-hover:shadow-md">
                          <img 
                            src={staff.image || "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80"} 
                            alt={staff.name}
                            className="w-full h-full object-cover grayscale-[10%] transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <h5 className="text-[13px] font-semibold text-slate-800 mb-0.5 tracking-wide">{staff.name}</h5>
                        <p className="text-[11px] text-slate-500 font-medium tracking-wide">{staff.designation}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </section>
      )}

    </div>
  );
}
