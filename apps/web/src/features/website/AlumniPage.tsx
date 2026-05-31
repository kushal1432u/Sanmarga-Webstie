import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import api from '../../lib/api';

export default function AlumniPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data } = await api.get('/website/testimonials?active=true');
        const alumni = (data.data || []).filter((t: any) => t.type === 'alumni');
        
        if (alumni.length > 0) {
          setTestimonials(alumni);
        } else if (data.data && data.data.length > 0) {
          setTestimonials(data.data);
        } else {
          // Fallback dummy data if completely empty so the slider still renders
          setTestimonials([
            {
              name: 'Michel Clark',
              role: 'Marketing Manager',
              photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
              quote: 'Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo',
              company: ''
            },
            {
              name: 'Sarah Jenkins',
              role: 'Software Engineer',
              photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
              quote: 'My time at the college provided me with the strong foundation I needed to excel in the tech industry. The faculty were incredibly supportive and the hands-on projects were invaluable.',
              company: 'Google'
            },
            {
              name: 'David Chen',
              role: 'Data Scientist',
              photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
              quote: 'The academic rigor and vibrant campus life shaped not only my career path but also my character. I am proud to be an alumni of such an esteemed institution.',
              company: 'Microsoft'
            }
          ]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-[#eef5fa] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#2c65e2] animate-spin" />
      </div>
    );
  }

  if (testimonials.length === 0) {
    return null; // Should never happen now due to fallback
  }

  const current = testimonials[currentIndex];

  return (
    <div className="min-h-screen bg-[#e8f1fa] font-sans pb-20">
      
      {/* Hero Banner Section */}
      <div className="relative w-full h-[250px] md:h-[300px] mt-16 md:mt-20 flex items-center justify-center overflow-hidden bg-white">
        {/* Background Image with Light Wash Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-25 grayscale" 
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2000&auto=format&fit=crop)' }}
        />
        <div className="absolute inset-0 z-0 bg-white/70" />
        
        {/* Main Text */}
        <div className="relative z-20 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#362f2d] tracking-widest leading-tight">
            ALUMNI REUNITED!
          </h1>
        </div>

        {/* Bottom Border Elements */}
        <div className="absolute bottom-0 left-0 w-full h-3 bg-gray-400 z-10"></div>
        <div className="absolute bottom-3 left-[15%] md:left-[25%] w-32 md:w-48 h-10 md:h-14 bg-[#362f2d] z-10"></div>
      </div>

      <div className="flex flex-col items-center w-full">
        <div className="text-center mt-20 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">Our Distinguished Alumni</h2>
          <div className="w-24 h-1 bg-[#2c65e2] mx-auto mt-6"></div>
        </div>

      <div className="relative w-full max-w-5xl px-12 md:px-24 flex items-center justify-center min-h-[400px]">
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-0 md:left-4 z-20 p-2 md:p-3 border border-[#2c65e2] text-[#2c65e2] rounded-md hover:bg-[#2c65e2] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-0 md:right-4 z-20 p-2 md:p-3 border border-[#2c65e2] text-[#2c65e2] rounded-md hover:bg-[#2c65e2] hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
        </button>

        <div className="w-full max-w-[800px] relative mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-[#1e61fa] rounded-lg shadow-2xl relative pt-16 pb-12 px-8 md:px-20 text-center"
            >
              {/* Profile Image (Overlapping Top Border) */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-4 border-[#e8f1fa] overflow-hidden bg-slate-200 shadow-md">
                <img
                  src={current.photo || `https://ui-avatars.com/api/?name=${current.name}&background=random`}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Social Icons (Right Side) */}
              <div className="absolute top-1/4 right-4 md:right-6 flex flex-col gap-4 text-white/50">
                <a href="#" className="hover:text-white transition-colors" title="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition-colors" title="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#" className="hover:text-white transition-colors" title="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>

              {/* Header */}
              <h3 className="text-white text-2xl font-bold tracking-wide">{current.name}</h3>
              <p className="text-white/70 text-sm font-medium mt-1 tracking-wider uppercase">
                {current.role} {current.company ? `— ${current.company}` : ''}
              </p>

              {/* Quote */}
              <div className="mt-10 mb-8 relative">
                {/* Large Quotes */}
                <span className="absolute -top-6 -left-2 text-white/20 text-6xl font-serif">"</span>
                <p className="text-white text-sm md:text-base leading-relaxed italic relative z-10 px-4 md:px-8">
                  {current.quote}
                </p>
                <span className="absolute -bottom-10 -right-2 text-white/20 text-6xl font-serif">"</span>
              </div>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors border border-white/50 ${
                      idx === currentIndex ? 'bg-white' : 'bg-transparent hover:bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        </div>
      </div>
    </div>
  );
}
