import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Loader2, Calendar, MapPin, ArrowLeft, X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../lib/api';

const categoryTitles: Record<string, string> = {
  cultural: 'Cultural Events',
  sports: 'Sports Events',
  college: 'College Events'
};

const EventImageSlider = ({ images, title }: { images: string[], title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full bg-slate-200 flex items-center justify-center">
        <span className="text-slate-400">No image available</span>
      </div>
    );
  }

  const next = () => setCurrentIndex((p) => (p + 1) % images.length);
  const prev = () => setCurrentIndex((p) => (p === 0 ? images.length - 1 : p - 1));

  return (
    <div className="w-full h-full relative group">
      <img 
        src={images[currentIndex]} 
        alt={`${title} - ${currentIndex + 1}`} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      {images.length > 1 && (
        <>
          <button 
            onClick={(e) => { e.preventDefault(); prev(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button 
            onClick={(e) => { e.preventDefault(); next(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const FullscreenGallery = ({ event, onClose }: { event: any, onClose: () => void }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col">
      <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10">
        <h3 className="text-white text-xl md:text-2xl font-serif font-bold tracking-wider">
          {event.title} <span className="text-white/40 text-sm ml-2">Gallery</span>
        </h3>
        <button 
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        {selectedIdx === null ? (
          // Grid View
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto pb-10">
            {event.images.map((src: string, idx: number) => (
              <div 
                key={idx} 
                onClick={() => setSelectedIdx(idx)}
                className="aspect-square rounded-xl overflow-hidden cursor-pointer group relative bg-slate-900 border border-white/10 shadow-xl"
              >
                <img 
                  src={src} 
                  alt={`Gallery ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-transform transform scale-50 group-hover:scale-100" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Fullscreen single view (with navigation)
          <div className="w-full h-full flex flex-col relative max-w-7xl mx-auto items-center justify-center">
            <button 
              onClick={() => setSelectedIdx(null)} 
              className="absolute top-0 left-0 text-white/70 hover:text-white flex items-center gap-2 mb-4 bg-white/10 px-4 py-2 rounded-lg z-10 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Grid
            </button>
            <div className="relative w-full h-[80vh] flex items-center justify-center group">
              <img src={event.images[selectedIdx]} className="max-w-full max-h-full object-contain drop-shadow-2xl" alt="Full view" />
              
              {event.images.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedIdx(p => p === 0 ? event.images.length - 1 : p! - 1); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 border border-white/20"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedIdx(p => (p! + 1) % event.images.length); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/30 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 border border-white/20"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
            <div className="text-white/50 mt-4 font-mono font-medium tracking-widest">
              {selectedIdx + 1} / {event.images.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};



export default function EventCategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [galleryEvent, setGalleryEvent] = useState<any | null>(null);

  useEffect(() => {
    const fetchCategoryEvents = async () => {
      try {
        const { data } = await api.get('/website/events?active=true');
        if (data.data?.length > 0) {
          // Filter by category
          const filtered = data.data.filter((e: any) => e.category === category);
          // Sort by date (descending - newest first)
          filtered.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
          setEvents(filtered);
        }
      } catch (err) {
        console.error('Failed to fetch events', err);
      } finally {
        setLoading(false);
      }
    };
    
    if (category) {
      fetchCategoryEvents();
    }
  }, [category]);

  const title = category ? categoryTitles[category] || 'Events' : 'Events';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20 bg-[#f8f9fa]">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* Header */}
      <section className="relative w-full h-[40vh] min-h-[300px] flex flex-col items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80" 
            alt="Category Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
              {title}
            </h1>
            <div className="w-24 h-1.5 bg-indigo-500 mx-auto rounded-full mb-8"></div>
          </motion.div>
          
          <Link to="/events" className="text-slate-300 hover:text-white flex items-center gap-2 transition-colors uppercase tracking-widest text-sm font-semibold">
            <ArrowLeft className="w-4 h-4" /> Back to Categories
          </Link>
        </div>
      </section>

      {/* Events List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        {events.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <h3 className="text-2xl text-slate-600 mb-2 font-serif">No events found</h3>
            <p className="text-slate-500">There are currently no events listed in this category.</p>
          </div>
        ) : (
          <div className="grid gap-12">
            {events.map((event, idx) => (
              <motion.div 
                key={event._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-slate-100"
              >
                {/* Event Image */}
                <div className="w-full lg:w-2/5 h-[300px] lg:h-auto relative overflow-hidden">
                  <EventImageSlider images={event.images} title={event.title} />
                  {event.isPast && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/90 text-white text-xs font-bold uppercase tracking-wider rounded backdrop-blur-sm">
                      Completed
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="w-full lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    {event.title}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-6 mb-6 text-sm font-medium text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-500" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-indigo-500" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed mb-8">
                    {event.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-4 items-center">
                    {event.organizer && (
                      <p className="text-sm text-slate-500 w-full mb-2">
                        <span className="font-semibold text-slate-700">Organized by:</span> {event.organizer}
                      </p>
                    )}
                    
                    {event.registrationLink && !event.isPast && (
                      <a 
                        href={event.registrationLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/30"
                      >
                        Register Now
                      </a>
                    )}
                    
                    {event.images && event.images.length > 0 && (
                      <button 
                        onClick={() => setGalleryEvent(event)}
                        className="inline-flex items-center gap-2 px-6 py-3 border-2 border-slate-200 text-slate-700 font-bold rounded-lg hover:border-indigo-600 hover:text-indigo-600 transition-colors"
                      >
                        <ImageIcon className="w-5 h-5" />
                        See More Photos
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Gallery Modal */}
      {galleryEvent && (
        <FullscreenGallery 
          event={galleryEvent} 
          onClose={() => setGalleryEvent(null)} 
        />
      )}

    </div>
  );
}
