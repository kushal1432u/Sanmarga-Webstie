import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../lib/api';

export default function CoFoundersMessagePage() {
  const [boardMembers, setBoardMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const { data } = await api.get('/website/management?active=true');
        // Filter out Chairman, keep everyone else as Co-Founders/Board
        const filtered = data?.data?.filter((m: any) => !m.designation?.toLowerCase().includes('chairman'));
        
        // Sort by order if available
        const sorted = filtered.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
        setBoardMembers(sorted);
      } catch (err) {
        console.error('Failed to fetch board members', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBoard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  // Fallback data if DB is empty to match the visual style
  const displayMembers = boardMembers.length > 0 ? boardMembers : [
    { _id: '1', name: 'Dr. M.P. Shyam', designation: 'President, RVEI', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', message: '' },
    { _id: '2', name: 'Dr. C. Vinod Hayagriv', designation: 'Vice President, RVEI', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', message: '' },
    { _id: '3', name: 'Mr. A.C. Chandrashekar Raju', designation: 'Vice President, RVEI', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', message: '' },
    { _id: '4', name: 'Sri. K.G. Subbarama Setty', designation: 'Hon. Treasurer, RVEI', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', message: '' },
  ];

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="mb-16 md:mb-24 text-center">
          <h1 className="text-4xl md:text-5xl text-indigo-900 font-serif tracking-wide mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Board of Management
          </h1>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
          {displayMembers.map((member, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              {/* Photo */}
              <Link to={`/board/${member._id || member.name.replace(/\s+/g, '-').toLowerCase()}`} className="w-full">
                <div className="w-full aspect-[3/4] overflow-hidden mb-6 bg-slate-100 relative rounded-2xl shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <img 
                    src={member.photo || "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-indigo-900/10 transition-colors duration-500"></div>
                </div>
              </Link>
              
              {/* Info */}
              <div className="text-center px-2 w-full flex flex-col flex-1">
                <Link to={`/board/${member._id || member.name.replace(/\s+/g, '-').toLowerCase()}`}>
                  <h3 className="text-2xl text-slate-800 font-serif mb-2 transition-colors group-hover:text-indigo-600" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {member.name}
                  </h3>
                </Link>
                <p className="text-sm md:text-[13px] text-slate-500 uppercase tracking-widest font-medium mb-3">
                  {member.designation}
                </p>
                {/* Optional Message Preview */}
                {member.message && (
                  <div className="flex flex-col h-full justify-between">
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3 mb-4">
                      "{member.message}"
                    </p>
                    <Link to={`/board/${member._id || member.name.replace(/\s+/g, '-').toLowerCase()}`} className="text-indigo-600 text-sm font-semibold hover:text-indigo-800 hover:underline inline-flex items-center justify-center mt-auto">
                      Read Full Message <span className="ml-1">→</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
