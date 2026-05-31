import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';

const fallbackCourses = [
  {
    code: 'PCMB',
    name: 'P C M B',
    subjects: 'Physics | Chemistry |\nMathematics | Biology',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1920&q=80',
    description: 'PCMB stands for Physics, Chemistry, Mathematics and Biology. This combination is chosen by students who wish to pursue careers in science and technology, particularly in fields such as medicine, engineering and biotechnology.'
  },
  {
    code: 'PCMC',
    name: 'P C M C',
    subjects: 'Physics | Chemistry |\nMathematics | Computer\nScience',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1920&q=80',
    description: 'PCMC stands for Physics, Chemistry, Mathematics and Computer Science. This combination is chosen by students who are interested in the fields of computer science and technology.'
  },
  {
    code: 'PCME',
    name: 'P C M E',
    subjects: 'Physics | Chemistry |\nMathematics | Electronics',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1920&q=80',
    description: 'PCME stands for Physics, Chemistry, Mathematics and Electronics. This combination is chosen by students interested in pursuing careers in engineering and technology.'
  }
];

export default function DepartmentsPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCourse, setActiveCourse] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await api.get('/website/courses?active=true');
        if (data.data?.length > 0) {
          setCourses(data.data);
          setActiveCourse(data.data[0].code);
        } else {
          setCourses(fallbackCourses);
          setActiveCourse(fallbackCourses[0].code);
        }
      } catch (err) {
        console.log('Failed to fetch courses');
        setCourses(fallbackCourses);
        setActiveCourse(fallbackCourses[0].code);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const activeData = courses.find((c) => c.code === activeCourse);

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <h1 className="text-4xl text-slate-800 font-serif mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Our Courses</h1>
        
        <div className="text-[15px] text-slate-700 leading-relaxed space-y-4 mb-10 font-medium">
          <p>The duration of the Pre-University course is spread over a period of 2 academic years.</p>
          <p>Medium of instruction is English. However, students may, at their option, answer in either English or Kannada in the public examination.</p>
          <div>
            <p>The course of study is in 2 Parts:</p>
            <p>Part – I: Language</p>
            <p>Part – II: Core Subjects</p>
          </div>
        </div>

        {/* Part I */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-[#3b3c8f] tracking-widest mb-3 uppercase">Part I - Language</h2>
          <div className="w-full h-[1px] bg-slate-300 mb-4"></div>
          <p className="text-[15px] font-medium text-slate-700">English with an option for Kannada, Hindi, Sanskrit and French.</p>
        </div>

        {/* Part II */}
        <div className="mb-12">
          <h2 className="text-lg font-bold text-[#3b3c8f] tracking-widest mb-3 uppercase">Part II - Core Subjects</h2>
          <div className="w-full h-[1px] bg-slate-300 mb-8"></div>

          {loading ? (
            <div className="flex justify-center items-center h-[400px]">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-stretch">
              
              {/* Tabs List */}
              <div className="w-full md:w-[28%] flex flex-col pt-4 relative z-10">
                {courses.map((course) => {
                  const isActive = activeCourse === course.code;
                  return (
                    <button
                      key={course.code}
                      onClick={() => setActiveCourse(course.code)}
                      className={`text-left p-6 md:p-8 transition-all ${
                        isActive 
                          ? 'border-y border-l border-slate-300 bg-white shadow-[-8px_0_20px_-10px_rgba(0,0,0,0.1)]' 
                          : 'border-y border-l border-transparent bg-transparent hover:bg-slate-50 opacity-60 hover:opacity-100'
                      }`}
                      style={isActive ? { marginRight: '-1px' } : {}}
                    >
                      <h3 className={`text-xl tracking-[0.2em] font-semibold mb-2 ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>{course.name}</h3>
                      <p className={`text-[13px] font-medium leading-relaxed whitespace-pre-line ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>{course.subjects.replace(/\|/g, '| ')}</p>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content (Image & Text) */}
              <div className="w-full md:w-[72%] border border-slate-300 p-4 md:p-6 bg-white relative z-0 min-h-[500px] flex">
                {activeData && (
                  <motion.div 
                    key={activeData.code}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full flex flex-col"
                  >
                    <div className="w-full flex-grow relative overflow-hidden min-h-[400px]">
                      <img src={activeData.image || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1920&q=80"} alt={activeData.code} className="w-full h-full object-cover absolute inset-0 bg-slate-100" />
                      <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-6 md:p-8 backdrop-blur-[2px]">
                        <p className="text-white text-[13px] md:text-sm leading-relaxed md:leading-loose font-medium">
                          {activeData.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
