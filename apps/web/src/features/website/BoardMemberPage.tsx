import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Loader2, ArrowLeft } from 'lucide-react';
import api from '../../lib/api';

export default function BoardMemberPage() {
  const { id } = useParams();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const { data } = await api.get('/website/management?active=true');
        const found = data?.data?.find((m: any) => m._id === id || m.name.replace(/\s+/g, '-').toLowerCase() === id);
        setMember(found);
      } catch (err) {
        console.error('Failed to fetch board member', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Member not found</h2>
        <Link to="/cofounders-message" className="text-indigo-600 hover:underline">Return to Board of Management</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 md:pt-32 md:pb-32 bg-[#fafafa] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        <Link to="/cofounders-message" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium mb-8 md:mb-12 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Board
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
          {/* Photo Section */}
          <div className="w-full md:w-5/12 lg:w-4/12 relative bg-slate-100 shrink-0">
            <div className="aspect-[3/4] md:h-full w-full">
              <img 
                src={member.photo || "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"} 
                alt={member.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Gradient Overlay for style */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
          </div>
          
          {/* Content Section */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl text-slate-900 font-serif mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              {member.name}
            </h1>
            <p className="text-sm md:text-base text-indigo-600 uppercase tracking-widest font-bold mb-8">
              {member.designation}
            </p>
            
            <div className="w-16 h-1 bg-indigo-200 rounded-full mb-8"></div>

            <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
              {member.message || member.bio || "No message available."}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
