import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  { id: 1, title: 'Main Campus Aerial View', category: 'campus', color: '#6366f1' },
  { id: 2, title: 'AI Research Lab', category: 'labs', color: '#8b5cf6' },
  { id: 3, title: 'Annual Convocation 2025', category: 'events', color: '#10b981' },
  { id: 4, title: 'Central Library', category: 'campus', color: '#f59e0b' },
  { id: 5, title: 'Robotics Workshop', category: 'labs', color: '#06b6d4' },
  { id: 6, title: 'Tech Fest INNOVATE 2025', category: 'events', color: '#ec4899' },
  { id: 7, title: 'Sports Complex', category: 'campus', color: '#f97316' },
  { id: 8, title: 'Smart Classroom', category: 'labs', color: '#6366f1' },
  { id: 9, title: 'Cultural Night', category: 'events', color: '#a855f7' },
  { id: 10, title: 'Hostel Block A', category: 'campus', color: '#14b8a6' },
  { id: 11, title: 'Chemistry Lab', category: 'labs', color: '#ef4444' },
  { id: 12, title: 'Google Recruitment Drive', category: 'events', color: '#10b981' },
  { id: 13, title: 'Innovation Hub', category: 'campus', color: '#8b5cf6' },
  { id: 14, title: 'Mechanical Workshop', category: 'labs', color: '#f59e0b' },
  { id: 15, title: 'Independence Day', category: 'events', color: '#f97316' },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categories = ['all', 'campus', 'labs', 'events'];
  const filtered = filter === 'all' ? galleryItems : galleryItems.filter((g) => g.category === filter);

  const currentIndex = selectedImage !== null ? filtered.findIndex((g) => g.id === selectedImage) : -1;

  const navigate = (dir: 'prev' | 'next') => {
    if (currentIndex === -1) return;
    const newIndex = dir === 'next' ? (currentIndex + 1) % filtered.length : (currentIndex - 1 + filtered.length) % filtered.length;
    setSelectedImage(filtered[newIndex].id);
  };

  return (
    <div className="pt-20">
      <section className="py-24 relative">
        <div className="aurora" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-xs font-semibold text-indigo-400 tracking-widest uppercase">Campus Life</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Photo <span className="gradient-text">Gallery</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <div className="flex gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  filter === cat ? 'bg-indigo-600 text-white' : 'bg-slate-800/50 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {filtered.map((item, i) => {
              // Random height for masonry effect
              const heights = ['h-48', 'h-56', 'h-64', 'h-72', 'h-52', 'h-60'];
              const height = heights[i % heights.length];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`${height} mb-4 rounded-xl overflow-hidden relative group cursor-pointer break-inside-avoid`}
                  onClick={() => setSelectedImage(item.id)}
                  style={{ backgroundColor: item.color + '20' }}
                >
                  {/* Colored placeholder background */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: item.color + '30' }}>
                        <ZoomIn className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <p className="text-xs font-medium text-white/70">{item.title}</p>
                      <span className="text-[9px] uppercase tracking-wider" style={{ color: item.color }}>{item.category}</span>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
                    <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <span className="text-[10px] text-slate-300 capitalize">{item.category}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 text-white/60 hover:text-white p-2">
              <X className="w-6 h-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); navigate('prev'); }} className="absolute left-4 text-white/60 hover:text-white p-2">
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); navigate('next'); }} className="absolute right-4 text-white/60 hover:text-white p-2">
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.div
              key={selectedImage}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[80vw] h-[70vh] rounded-2xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: (galleryItems.find((g) => g.id === selectedImage)?.color || '#6366f1') + '30' }}
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-white mb-2">{galleryItems.find((g) => g.id === selectedImage)?.title}</p>
                <p className="text-sm text-slate-400 capitalize">{galleryItems.find((g) => g.id === selectedImage)?.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
