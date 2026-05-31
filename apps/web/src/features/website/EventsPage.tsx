import { useState, useEffect } from 'react';
import { Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../lib/api';

const fallbackImages: Record<string, string[]> = {
  cultural: [
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=800&q=80'
  ],
  sports: [
    'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&w=800&q=80'
  ],
  college: [
    'https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
  ]
};

const sections = [
  {
    id: 'cultural',
    title: 'CULTURAL',
    bgText: 'C U L T U R A L',
    theme: 'light',
    imagePosition: 'right'
  },
  {
    id: 'sports',
    title: 'SPORTS',
    bgText: 'S P O R T S',
    theme: 'dark',
    imagePosition: 'left'
  },
  {
    id: 'college',
    title: 'COLLEGE',
    bgText: 'C O L L E G E',
    theme: 'light',
    imagePosition: 'right'
  }
];

// Reusable component for each category section with a built-in image slider
const CategorySection = ({ section, images, index }: { section: any, images: string[], index: number }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const isDark = section.theme === 'dark';
  const isImageRight = section.imagePosition === 'right';

  const nextSlide = () => {
    setSlideIdx((prev) => (prev + 1 >= images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? Math.max(0, images.length - 2) : prev - 1));
  };

  useEffect(() => {
    if (images.length <= (typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2)) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative w-full overflow-hidden">
      {/* The cyan separator block - shown above the section, left aligned (offset) */}
      {index > 0 && (
        <div className="absolute top-0 left-[20%] w-[150px] md:w-[250px] h-3 md:h-4 bg-[#008f9b] z-20"></div>
      )}

      <div className={`w-full ${isDark ? 'bg-[#2a2624]' : 'bg-white'} relative py-16 md:py-24`}>
        {/* Giant Background Outline Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden flex justify-center pointer-events-none select-none z-0">
          <span 
            className="text-[120px] md:text-[200px] lg:text-[280px] font-bold whitespace-nowrap opacity-100"
            style={{ 
              WebkitTextStroke: isDark ? '2px rgba(255,255,255,0.05)' : '2px rgba(0,0,0,0.05)',
              color: 'transparent',
              fontFamily: 'var(--font-display)'
            }}
          >
            {section.bgText}
          </span>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
          <div className={`flex flex-col ${isImageRight ? 'md:flex-row' : 'md:flex-row-reverse'} items-center justify-between gap-12 lg:gap-20`}>
            
            {/* Text Content */}
            <div className={`flex-1 flex flex-col justify-center ${isImageRight ? 'items-start text-left' : 'items-end text-right'}`}>
              <h2 className={`text-5xl md:text-6xl lg:text-[80px] font-serif tracking-widest mb-8 ${isDark ? 'text-white' : 'text-[#3d322c]'}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                {section.title}
              </h2>
              <Link to={`/events/${section.id}`} className={`px-8 py-2 border rounded-md text-sm tracking-widest uppercase transition-colors inline-block text-center mt-4 max-w-fit ${
                isDark 
                  ? 'border-white text-white hover:bg-white hover:text-[#2a2624]' 
                  : 'border-[#3d322c] text-[#3d322c] hover:bg-[#3d322c] hover:text-white'
              }`}>
                See more
              </Link>
            </div>

            {/* Images Slider (Shows 2 images at a time on desktop, 1 on mobile) */}
            <div className="flex-1 w-full relative h-[300px] md:h-[400px] shadow-2xl overflow-hidden group">
              <div 
                className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]" 
                style={{ 
                  transform: `translateX(-${slideIdx * (typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 50)}%)` 
                }}
              >
                {images.map((img, idx) => (
                  <div key={idx} className="w-full md:w-1/2 shrink-0 h-full border-r border-white/10 last:border-r-0">
                    <img src={img} alt={`${section.title} ${idx + 1}`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                ))}
              </div>
              
              {/* Slider Controls - shown on hover if there are enough images */}
              {images.length > (typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2) && (
                <>
                  <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10 opacity-0 group-hover:opacity-100">
                    <ChevronLeft className="w-6 h-6 text-slate-800" />
                  </button>
                  <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10 opacity-0 group-hover:opacity-100">
                    <ChevronRight className="w-6 h-6 text-slate-800" />
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default function EventsPage() {
  const [eventsData, setEventsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/website/events?active=true');
        if (data.data?.length > 0) {
          setEventsData(data.data);
        }
      } catch (err) {
        console.log('Using fallback events data');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const getImagesForCategory = (categoryId: string) => {
    // Filter events by category and get their images
    const categoryEvents = eventsData.filter(e => e.category === categoryId && e.images && e.images.length > 0);
    const images = categoryEvents.flatMap(e => e.images);
    
    if (images.length === 1) return [images[0], images[0]]; // Duplicate to fill the 2-slot slider
    if (images.length >= 2) return images; // Use all user uploaded images
    
    // Use fallback only if no events/images exist for this category
    return fallbackImages[categoryId] || fallbackImages.college;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20 bg-[#ebebeb]">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen font-serif">
      
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80" 
            alt="Events Background" 
            className="w-full h-full object-cover opacity-[0.25]"
          />
          {/* A slight white gradient overlay to fade the image as per mockup */}
          <div className="absolute inset-0 bg-white/60 mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-[60px] md:text-[100px] lg:text-[140px] font-bold text-[#3d322c] leading-none tracking-wider font-sans">
            EVENTS
          </h1>
        </div>
      </section>

      {/* Dynamic Event Sections */}
      {sections.map((section, index) => (
        <CategorySection 
          key={section.id} 
          section={section} 
          images={getImagesForCategory(section.id)} 
          index={index} 
        />
      ))}

    </div>
  );
}
