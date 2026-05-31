import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';

const fallbackFacilities = [
  { category: 'Campus Infrastructure', title: 'BUILDING', image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Campus Infrastructure', title: 'CAMPUS', image: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Campus Infrastructure', title: 'CLASSROOM', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Campus Infrastructure', title: 'CORRIDOR', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Campus Infrastructure', title: 'HALLWAY', image: 'https://images.unsplash.com/photo-1519452285860-2ff5861b5c2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Library', title: 'LIBRARY HALL', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Laboratory', title: 'SCIENCE LAB', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Auditorium', title: 'MAIN STAGE', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
  { category: 'Sports', title: 'BASKETBALL', image: 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' },
];

export default function FacilitiesPage() {
  const [facilities, setFacilities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const { data } = await api.get('/website/facilities?active=true');
        const items = data.data?.length > 0 ? data.data : fallbackFacilities;
        setFacilities(items);
        
        // Get unique categories
        const categories = [...new Set(items.map((f: any) => f.category))];
        if (categories.length > 0) setActiveCategory(categories[0] as string);
      } catch (err) {
        console.log('Failed to fetch facilities');
        setFacilities(fallbackFacilities);
        const categories = [...new Set(fallbackFacilities.map((f: any) => f.category))];
        if (categories.length > 0) setActiveCategory(categories[0] as string);
      } finally {
        setLoading(false);
      }
    };
    fetchFacilities();
  }, []);

  const categories = [...new Set(facilities.map(f => f.category))];
  const activeImages = facilities.filter(f => f.category === activeCategory);

  return (
    <div className="bg-white min-h-screen pb-20">
      
      {/* Header Section */}
      <section className="relative w-full py-20 md:py-28 flex flex-col items-center justify-center border-b border-slate-200">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Facilities Background" 
            className="w-full h-full object-cover opacity-[0.15] mix-blend-multiply grayscale"
          />
        </div>
        <div className="relative z-10 text-center px-4 w-full max-w-4xl mt-12">
          <h1 className="text-4xl md:text-[50px] text-slate-800 tracking-wide mb-6 font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
            What we have built
          </h1>
          <div className="w-full h-[1px] bg-slate-400 mb-6 max-w-[600px] mx-auto"></div>
          <p className="text-lg md:text-xl text-slate-600 tracking-widest font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
            Facilities of RV PU College
          </p>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        </div>
      ) : (
        <>
          {/* Navigation Tabs */}
          <section className="w-full border-b border-slate-200 -mt-[1px] relative z-20 overflow-x-auto">
            <div className="max-w-6xl mx-auto flex min-w-max md:w-full border-x border-slate-200 bg-white">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat as string}
                    onClick={() => setActiveCategory(cat as string)}
                    className={`flex-1 min-w-[150px] py-5 px-4 text-center border-r border-slate-200 last:border-r-0 relative transition-colors ${
                      isActive ? 'bg-white z-10' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    {isActive && (
                      <>
                        <div className="absolute top-0 left-0 right-0 h-1 bg-slate-400"></div>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-slate-200 rotate-45 z-20"></div>
                      </>
                    )}
                    <span className={`text-[13px] md:text-sm tracking-wider font-medium ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>
                      {cat as string}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Content Section */}
          <section className="max-w-6xl mx-auto px-6 md:px-12 pt-16">
            <p className="text-[13px] md:text-sm text-slate-700 leading-relaxed md:leading-loose text-justify mb-16 font-medium">
              The campus is well-equipped with modern infrastructure to ensure a comfortable learning environment for our students in order for them to succeed in their endeavours. We have a state of the art library, fully equipped laboratories, spacious auditorium and a wide range of sports facilities. Our school's infrastructure has been carefully planned to boost student learning, faculty research output, and overall quality of campus life.
            </p>

            {/* Expanding Image Accordion */}
            <div 
              className="w-full h-[400px] md:h-[500px] flex gap-2 md:gap-4 overflow-hidden mb-12"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {activeImages.map((img, i) => (
                <div 
                  key={img._id || i} 
                  className="relative transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] cursor-pointer overflow-hidden group bg-slate-100"
                  style={{ flex: hoveredIndex === i ? 4 : 1 }}
                  onMouseEnter={() => setHoveredIndex(i)}
                >
                  {/* Image */}
                  <img 
                    src={img.image || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80"} 
                    alt={img.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  />
                  
                  {/* Gradient Overlay when expanded */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700 ${
                      hoveredIndex === i ? 'opacity-100' : 'opacity-0'
                    }`}
                  ></div>
                  
                  {/* Overlay for non-expanded images to dim them slightly if one is hovered */}
                  <div 
                    className={`absolute inset-0 bg-black/40 transition-opacity duration-700 ${
                      hoveredIndex !== null && hoveredIndex !== i ? 'opacity-100' : 'opacity-0'
                    }`}
                  ></div>

                  {/* Title Text */}
                  <div 
                    className={`absolute bottom-8 left-0 right-0 text-center z-10 transition-all duration-500 delay-100 ${
                      hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <span className="text-white font-bold tracking-[0.3em] uppercase text-sm md:text-lg drop-shadow-md">
                      {img.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
