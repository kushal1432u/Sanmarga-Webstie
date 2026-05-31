import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../lib/api';

export default function AboutPage() {
  const [managementData, setManagementData] = useState<any[]>([]);
  const [aboutData, setAboutData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [mgtRes, aboutRes] = await Promise.all([
          api.get('/website/management?active=true').catch(() => null),
          api.get('/website/about').catch(() => null)
        ]);
        if (mgtRes?.data?.data) setManagementData(mgtRes.data.data);
        if (aboutRes?.data?.data) setAboutData(aboutRes.data.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const founder = managementData.find(m => m.designation?.toLowerCase().includes('founder') || m.order === 1);
  const otherManagement = managementData.filter(m => m._id !== founder?._id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-16 md:pt-20 bg-white min-h-screen">
      
      {/* ═══ ABOUT RV PU SECTION ═══ */}
      <section className="w-full relative py-12 md:py-24 border-b border-indigo-100">
        <div className="absolute inset-0 bg-center bg-cover opacity-[0.03]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3')" }}></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Text Left */}
            <div className="w-full md:w-1/2 pr-0 md:pr-10">
               <div className="mb-2">
                 <span className="text-3xl text-indigo-900 tracking-wide font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>About</span>
                 <h1 className="text-5xl md:text-5xl font-bold text-indigo-900 tracking-widest mt-1 mb-8" style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}>STUDENTS' EDUCATION SOCIETY</h1>
               </div>
               <p className="text-[13px] md:text-sm text-slate-800 leading-relaxed font-medium mb-4 text-justify">
                 Students Education society came into existence with aim and motto "by the students, of the students and for the students". The society came into form in the year 2016-17. This society came into its being to overcome the difficulty of students and parents for going to different coaching classes in town. The journey to this began in the year 2007 when Mr. Rajesh Kulkarni and Mr. Premanand Ronad founded "TRINITY SOLUTIONS" to disseminate Programming Languages and to help students of Computer Science prepare projects.
               </p>
               <p className="text-[13px] md:text-sm text-slate-800 leading-relaxed font-medium mb-10 text-justify">
                 A cluster of four enthusiasts Mr. Rohit Wadeyar, Mr Sayed Mateen Mulla, Mr. Udupi Deshpande and Mr. Rahul Wadeyar with degrees in Engineering, drifted to teaching as their calling instead of accepting lucrative offers in Multinational Companies. Thus, came the RADIANT TUITION CLASSES into being in 2013 which was house with Trinity Solutions. Though, in the beginning, it seemed an unexpected move from the engineers transforming themselves into teachers, it slowly gathered momentum and popularity among the Tuition Classes in the city. Today we do not see teaching as a profession but rather, as a way of celebrating life. We are not learned but many see learning and we believe the mission of teaching rewards us with unexpected gifts.
               </p>
            </div>

            {/* Image Right */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <div className="w-full max-w-[600px] shadow-2xl relative">
                <img 
                  src={aboutData?.imageUrl || "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"} 
                  alt="About Sanmarga" 
                  className="w-full h-auto object-cover border-4 border-white"
                />
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 pt-16 border-t border-slate-200">
            {/* Vision */}
            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-8 -translate-y-1/2 bg-indigo-900 text-white px-6 py-2 rounded-full font-bold tracking-widest text-sm uppercase">Our Vision</div>
              <p className="text-[14px] md:text-base text-slate-700 leading-relaxed font-medium italic mb-6">
                ".... Ignorance is the curse of God, Knowledge the wing wherewith we fly to heaven."
              </p>
              <p className="text-[13px] md:text-[14px] text-slate-800 leading-relaxed font-medium mb-4 text-justify">
                Sanmarg will offer affordable class education to all students in order to raise the society to great heights. And will build the individuals in all dimensions by nurturing human values and ethics and by imparting knowledge which emphasizes on life skills.
              </p>
              <p className="text-[13px] md:text-[14px] text-slate-800 leading-relaxed font-medium text-justify">
                Will exhaust its treasure of knowledge in making the individuals ready to face the competitive world and become responsible citizens with a mind set to enrich the community by practicing discipline, mutual respect and patriotism.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-8 -translate-y-1/2 bg-rose-600 text-white px-6 py-2 rounded-full font-bold tracking-widest text-sm uppercase">Our Mission</div>
              <p className="text-[13px] md:text-[14px] text-slate-800 leading-relaxed font-medium mb-4 text-justify">
                To impart transformative and genuine education to enable humans to face challenges of the contemporary society and to unearth the mysteries of the nature.
              </p>
              <p className="text-[13px] md:text-[14px] text-slate-800 leading-relaxed font-medium mb-4 text-justify">
                To develop reasoning power, critical thinking, positive attitude, problem solving, communicative competence, confidence level, team work, creativity, aesthetic sense, innovative ideas, and make the learners active practitioners of science and technology.
              </p>
              <p className="text-[13px] md:text-[14px] text-slate-800 leading-relaxed font-medium text-justify">
                The mission of 'Sanmarg Pre-University College' is to evolve, synthesize and spread the power of knowledge to arm the new millennium.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ═══ FOUNDER SECTION ═══ */}
      {founder && (
        <section className="w-full bg-[#433b37] py-16 md:py-20 relative">
          <div className="absolute inset-0 bg-center bg-cover opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3')" }}></div>
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-16 relative z-10">
            
            {/* Image Left */}
            <div className="w-full md:w-[35%] flex justify-center">
              <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                <img 
                  src={founder.photo || "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                  alt={founder.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text Right */}
            <div className="w-full md:w-[65%]">
              <h2 className="text-3xl md:text-4xl text-white font-serif tracking-wide mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {founder.name}
              </h2>
              <p className="text-[#d4af37] text-sm font-semibold tracking-wider mb-6">{founder.designation}</p>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed mb-10 font-medium">
                {founder.bio || founder.message}
              </p>
              <div className="flex items-center gap-4">
                <div className="h-[1px] bg-slate-500 w-48"></div>
                <Link to="#" className="text-sm font-semibold text-white hover:text-slate-200 flex items-center gap-2 transition-colors tracking-widest uppercase">
                   Know More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
