import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  GraduationCap, Users, Award, BookOpen, Briefcase, Globe, Brain,
  ChevronRight, ArrowRight, Sparkles, Shield, Zap, Building2,
  FlaskConical, Library, Star, Quote, Loader2, ChevronLeft
} from 'lucide-react';
import api from '../../lib/api';

const fallbackTestimonials = [
  { _id: '1', name: 'Priya Sharma', role: 'CS Graduate, 2025', company: 'Google', quote: 'Sanmarga transformed my career. The AI-powered learning platform helped me prepare for Google interviews like nothing else.', type: 'alumni' },
  { _id: '2', name: 'Rahul Verma', role: 'ECE Graduate, 2024', company: 'Microsoft', quote: 'The placement cell and industry connections are extraordinary. I had 5 offers before my final semester ended.', type: 'alumni' },
  { _id: '3', name: 'Anita Reddy', role: 'MBA, 2025', company: 'McKinsey', quote: 'The blend of technology and business education here is unique. I felt prepared for any challenge from day one.', type: 'alumni' },
];

export default function HomePage() {
  const [testimonialsData, setTestimonialsData] = useState<any[]>(fallbackTestimonials);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const [aboutData, setAboutData] = useState<any>(null);
  
  const [eventsData, setEventsData] = useState<any[]>([]);
  const [eventSlideIdx, setEventSlideIdx] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [testRes, heroRes, aboutRes, eventsRes] = await Promise.all([
          api.get('/website/testimonials').catch(() => null),
          api.get('/website/hero-slides').catch(() => null),
          api.get('/website/about').catch(() => null),
          api.get('/website/events').catch(() => null)
        ]);
        
        if (testRes?.data?.data?.length > 0) setTestimonialsData(testRes.data.data);
        if (heroRes?.data?.data?.length > 0) setHeroSlides(heroRes.data.data);
        if (aboutRes?.data?.data) setAboutData(aboutRes.data.data);
        if (eventsRes?.data?.data?.length > 0) setEventsData(eventsRes.data.data);
      } catch (err) {
        console.log('Using fallback data');
      } finally {
        setLoadingTestimonials(false);
      }
    };
    fetchData();
  }, []);

  // Auto-advance slider
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));

  // Events slider logic
  const eventsWithImages = eventsData.filter(e => e.images && e.images.length > 0);
  // Fallback events if none from API for demonstration
  const displayEvents = eventsWithImages.length > 0 ? eventsWithImages : [
    { _id: 'e1', title: 'Sports Meet', images: ['https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80'] },
    { _id: 'e2', title: 'Cultural Fest', images: ['https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=800&q=80'] },
    { _id: 'e3', title: 'Science Exhibition', images: ['https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80'] }
  ];
  
  const nextEvent = () => setEventSlideIdx(p => (p + 1) % displayEvents.length);
  const prevEvent = () => setEventSlideIdx(p => (p === 0 ? displayEvents.length - 1 : p - 1));

  useEffect(() => {
    if (displayEvents.length <= (typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2)) return;
    const interval = setInterval(() => {
      setEventSlideIdx(p => (p + 1) % displayEvents.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [displayEvents.length]);

  const stats = [
    { value: '4,850+', label: 'Students Enrolled', icon: GraduationCap },
    { value: '312+', label: 'Expert Faculty', icon: Users },
    { value: '94.5%', label: 'Placement Rate', icon: Briefcase },
    { value: '200+', label: 'Recruiting Partners', icon: Building2 },
    { value: '156+', label: 'Research Papers', icon: FlaskConical },
    { value: '200', label: 'Acre Smart Campus', icon: Globe },
  ];

  const features = [
    { title: 'AI-Powered Learning', desc: 'Personalized learning paths powered by advanced AI that adapts to each student\'s pace and style.', icon: Brain, gradient: 'from-indigo-500 to-blue-500' },
    { title: 'Smart Campus', desc: 'IoT-enabled campus with digital twin technology for real-time monitoring and optimization.', icon: Zap, gradient: 'from-violet-500 to-purple-500' },
    { title: 'World-Class Faculty', desc: '312+ expert faculty members with research experience from top global universities.', icon: Users, gradient: 'from-emerald-500 to-teal-500' },
    { title: 'Industry Connect', desc: '200+ recruiting partners including Google, Microsoft, TCS, and more global leaders.', icon: Briefcase, gradient: 'from-cyan-500 to-blue-500' },
    { title: 'Research Excellence', desc: 'State-of-the-art labs and research centers driving innovation across disciplines.', icon: FlaskConical, gradient: 'from-amber-500 to-orange-500' },
    { title: 'Digital Library', desc: '50,000+ books and 10,000+ digital resources accessible from anywhere, anytime.', icon: Library, gradient: 'from-rose-500 to-pink-500' },
  ];

  const departments = [
    { name: 'Computer Science', code: 'CSE', students: 920, gradient: 'from-indigo-500 to-blue-600' },
    { name: 'Electronics', code: 'ECE', students: 680, gradient: 'from-violet-500 to-purple-600' },
    { name: 'Mechanical', code: 'ME', students: 720, gradient: 'from-pink-500 to-rose-600' },
    { name: 'Civil', code: 'CE', students: 540, gradient: 'from-amber-500 to-orange-600' },
    { name: 'Business Admin', code: 'BBA', students: 850, gradient: 'from-emerald-500 to-green-600' },
    { name: 'Law', code: 'LAW', students: 240, gradient: 'from-cyan-500 to-teal-600' },
  ];

  const colors = [
    'from-indigo-500 to-purple-600',
    'from-rose-500 to-pink-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-cyan-500 to-blue-600'
  ];

  return (
    <div>
      {/* ═══ DYNAMIC HERO SECTION ═══ */}
      <section className="relative overflow-hidden w-full h-screen min-h-[600px] bg-slate-900 flex items-center justify-center">
        
        <AnimatePresence>
          {heroSlides.length > 0 && (
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 z-0"
            >
              {heroSlides[currentSlide].mediaType === 'video' ? (
                <video
                  src={heroSlides[currentSlide].mediaUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={heroSlides[currentSlide].mediaUrl}
                  alt={heroSlides[currentSlide].title}
                  className="w-full h-full object-cover"
                />
              )}
              {/* Dark Overlay for readability */}
              <div className="absolute inset-0 bg-black/50" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            {heroSlides.length > 0 && (
              <motion.div
                key={currentSlide + '-content'}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-4xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  India's Premier Institution
                </div>
                
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg" style={{ fontFamily: 'var(--font-display)' }}>
                  {heroSlides[currentSlide].title}
                </h1>
                
                <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow-md">
                  {heroSlides[currentSlide].subtitle}
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                  {heroSlides[currentSlide].ctaText && (
                    <Link
                      to={heroSlides[currentSlide].ctaLink || '/admissions'}
                      className="px-8 py-3.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-colors shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2"
                    >
                      {heroSlides[currentSlide].ctaText} <ArrowRight className="w-5 h-5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        {heroSlides.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-black/50 border border-white/20 text-white transition-all backdrop-blur-sm"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-black/50 border border-white/20 text-white transition-all backdrop-blur-sm"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentSlide ? 'bg-indigo-500 w-8' : 'bg-white/50 hover:bg-white'}`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* ═══ ABOUT / WELCOME SECTION ═══ */}
      <section className="w-full relative border-t-[8px] border-indigo-200 bg-white">
        <div className="w-full min-h-[450px] relative flex flex-col md:flex-row items-center">
          {/* Background Image with 10% opacity */}
          <div className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}></div>
          
          {/* Left Side (Clear Area with Dynamic Image) */}
          <div className="hidden md:flex w-[35%] h-full relative z-10 items-center justify-center p-8 lg:p-12">
            {aboutData?.imageUrl && (
              <img 
                src={aboutData.imageUrl} 
                alt="About Sanmarga PU" 
                className="w-full h-auto max-h-[350px] object-cover rounded-xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-500"
              />
            )}
          </div>
          
          {/* Right Side (Content) */}
          <div className="w-full md:w-[65%] relative z-10 flex flex-col justify-center px-8 md:px-16 py-12 md:py-20">
             <h2 className="text-3xl md:text-4xl text-indigo-900 mb-6 font-serif tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
               Welcome to Sanmarga PU
             </h2>
             <p className="text-sm md:text-[15px] text-slate-800 leading-relaxed mb-10 max-w-3xl font-medium">
               Welcome to Sanmarga PU College where our mission is to provide a positive learning environment that encourages students to reach their full potential. We are a pre-university college, offering comprehensive education for young adults to prepare for their university studies. Our college provides an excellent learning environment, with experienced and knowledgeable faculty, modern facilities, and abundant resources. We strive to provide our students.
             </p>
             <div className="flex items-center gap-4">
               <div className="h-[1px] bg-indigo-900/30 w-48"></div>
               <Link to="/about" className="text-sm font-semibold text-[#f05a5a] hover:text-red-600 flex items-center gap-2 transition-colors tracking-widest uppercase">
                  Know more <ArrowRight className="w-4 h-4" />
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* ═══ COURSES OFFERED SECTION ═══ */}
      <section className="w-full relative">
        
        {/* Fixed Enquire Now Button (visible on homepage) */}
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100]">
          <Link to="/admissions" className="bg-blue-600 text-white font-semibold py-8 px-1.5 text-[13px] tracking-[0.2em] hover:bg-blue-700 transition-colors shadow-xl flex items-center justify-center rounded-l-md border border-r-0 border-white/20">
            <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Enquire Now</span>
          </Link>
        </div>

        {/* Header */}
        <div className="w-full bg-[#4a423e] py-7 text-center">
          <h2 className="text-3xl text-white tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>
            Courses Offered
          </h2>
        </div>

        {/* Course 1: PCMB */}
        <div className="w-full h-[450px] relative bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
           {/* Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-white w-full h-full sm:via-white/50 md:via-white/80"></div>
           
           {/* Content Box on Right */}
           <div className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center items-center text-center p-8 z-10 bg-gradient-to-l from-white via-white to-transparent">
             <h3 className="text-4xl lg:text-5xl text-slate-900 mb-4 tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>PCMB</h3>
             <p className="text-sm lg:text-[15px] font-semibold text-slate-700 tracking-[0.25em] mb-6 uppercase leading-relaxed">Physics | Chemistry |<br/>Mathematics | Biology</p>
             <Link to="/academics" className="text-sm font-semibold text-[#f05a5a] hover:text-red-600 flex items-center gap-1 transition-colors tracking-widest capitalize">
                Details <ArrowRight className="w-4 h-4" />
             </Link>
           </div>
        </div>

        {/* Course 2: PCMC */}
        <div className="w-full h-[450px] relative bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
           {/* Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-white w-full h-full sm:via-white/50 md:via-white/80"></div>
           <div className="absolute inset-0 bg-purple-900/20 mix-blend-multiply"></div> {/* Slight purple tint as in mockup */}
           
           {/* Content Box on Right */}
           <div className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center items-center text-center p-8 z-10 bg-gradient-to-l from-white via-white to-transparent">
             <h3 className="text-4xl lg:text-5xl text-slate-900 mb-4 tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>PCMC</h3>
             <p className="text-sm lg:text-[15px] font-semibold text-slate-700 tracking-[0.25em] mb-6 uppercase leading-relaxed">Physics | Chemistry |<br/>Mathematics | Computer Sc.</p>
             <Link to="/academics" className="text-sm font-semibold text-[#f05a5a] hover:text-red-600 flex items-center gap-1 transition-colors tracking-widest capitalize">
                Details <ArrowRight className="w-4 h-4" />
             </Link>
           </div>
        </div>
        
        {/* Course 3: CEBA */}
        <div className="w-full h-[450px] relative bg-fixed bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
           {/* Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-white w-full h-full sm:via-white/50 md:via-white/80"></div>
           <div className="absolute inset-0 bg-orange-900/10 mix-blend-multiply"></div>
           
           {/* Content Box on Right */}
           <div className="absolute inset-y-0 right-0 w-full md:w-1/2 flex flex-col justify-center items-center text-center p-8 z-10 bg-gradient-to-l from-white via-white to-transparent">
             <h3 className="text-4xl lg:text-5xl text-slate-900 mb-4 tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>CEBA</h3>
             <p className="text-sm lg:text-[15px] font-semibold text-slate-700 tracking-[0.25em] mb-6 uppercase leading-relaxed">Computer Sc. | Economics |<br/>Business Studies | Accountancy</p>
             <Link to="/academics" className="text-sm font-semibold text-[#f05a5a] hover:text-red-600 flex items-center gap-1 transition-colors tracking-widest capitalize">
                Details <ArrowRight className="w-4 h-4" />
             </Link>
           </div>
        </div>
      </section>

      {/* ═══ EVENTS SECTION ═══ */}
      <section className="w-full bg-[#baaee0] py-12 md:py-20 relative overflow-hidden">
        <div className="w-full flex flex-col-reverse md:flex-row items-center max-w-[1920px] mx-auto">
           {/* Left side: Images Slider */}
           <div className="w-full md:w-[75%] px-4 md:pl-10 md:pr-4 relative mt-8 md:mt-0">
              <div className="overflow-hidden rounded-sm relative">
                <div 
                  className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]" 
                  style={{ transform: `translateX(-${eventSlideIdx * (typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 50)}%)` }}
                >
                  {displayEvents.map((event, idx) => (
                    <div key={event._id || idx} className="w-full md:w-1/2 shrink-0 px-2">
                      <div className="w-full h-[300px] md:h-[450px] relative group/img overflow-hidden bg-slate-900 shadow-xl">
                        <img 
                          src={event.images && event.images[0] ? event.images[0] : ''} 
                          alt={event.title} 
                          className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover/img:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end p-6">
                           <h3 className="text-white font-bold text-xl md:text-2xl drop-shadow-md">{event.title}</h3>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Controls */}
              {displayEvents.length > (typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2) && (
                <>
                  <button onClick={prevEvent} className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10">
                    <ChevronLeft className="w-6 h-6 text-slate-800" />
                  </button>
                  <button onClick={nextEvent} className="absolute right-6 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10">
                    <ChevronRight className="w-6 h-6 text-slate-800" />
                  </button>
                </>
              )}
           </div>
           
           {/* Right side: Text */}
           <div className="w-full md:w-[25%] flex flex-col justify-center items-center text-center p-8">
              <h2 className="text-5xl md:text-6xl text-white mb-6 tracking-wider drop-shadow-sm" style={{ fontFamily: "'Playfair Display', serif" }}>Events</h2>
              <Link to="/events" className="text-sm font-bold text-slate-800 hover:text-black flex items-center gap-2 transition-colors tracking-[0.2em] uppercase">
                  Details <ArrowRight className="w-4 h-4" />
              </Link>
           </div>
        </div>
      </section>

    </div>
  );
}
