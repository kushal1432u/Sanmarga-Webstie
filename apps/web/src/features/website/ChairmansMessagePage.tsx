import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';

export default function ChairmansMessagePage() {
  const [chairman, setChairman] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChairman = async () => {
      try {
        const { data } = await api.get('/website/management?active=true');
        // Find the Chairman in the management list
        const found = data?.data?.find((m: any) => m.designation?.toLowerCase().includes('chairman'));
        if (found) setChairman(found);
      } catch (err) {
        console.error('Failed to fetch management team', err);
      } finally {
        setLoading(false);
      }
    };
    fetchChairman();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  // Fallback content if not configured in CMS
  const defaultMessage = `As a parents' privilege, I address you to shape the future of your ward as one of the role models. The role of parents in their child's impressionable formative years is impeccable. The potential of your child can be traced by you at an early stage and this precocious resource can be tapped gradually at right time. You should believe that you are an important part in decision making and you need to be pro — active and sincere in your stance when it comes to the future of your ward.

We are in an age where competition is clearly the real and present danger, because of which there's a pressure from all sides and forces to reckon with from the word go, especially in the context of students. As a student, one needs to attain a high degree focus and this clarity will help him to map a better career.

At Sanmarg Pre- University College, nurturing the young minds is the key ingredient in our approach. We make sure our students rise to the league of global players, turn into individuals capable of taking their own decisions, as team mates or as cream of the crop, leading from the front.

Our Course — curriculum formula is an exemplary format which is centered on the real world and highly adaptable to the realities of the day. “Access to knowledge is the key to the realities of success”, managing this is given priority in our approach.

The cascade of courses is unrivalled and prepares our students for innovating, inculcating and inspiring others. Laboratories and workshops are well equipped with best tools available.

For students who come from various towns, cities across India and abroad, our main intent is to see them settle down to routine campus life at the earliest.`;

  const displayName = chairman?.name || 'Prof. Rajesh Kulkarni M.Sc(C.S),MBA';
  const displayDesignation = chairman?.designation || 'Chairman';
  const displayPhoto = chairman?.photo || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  const displayMessage = chairman?.message || defaultMessage;

  // Split message by double newline or single newline to render paragraphs properly
  const paragraphs = displayMessage.split(/\n+/).filter((p: string) => p.trim() !== '');

  return (
    <div className="pt-20 md:pt-28 bg-[#fafafa] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
        
        {/* Header */}
        <div className="mb-12 md:mb-16 text-center">
          <h1 className="text-4xl md:text-5xl text-indigo-900 font-serif tracking-wide mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Chairman's Message
          </h1>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-slate-100 flex flex-col md:flex-row">
          
          {/* Left Column - Image */}
          <div className="w-full md:w-5/12 bg-slate-50 relative p-8 md:p-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl mb-8">
              <img 
                src={displayPhoto} 
                alt={displayName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{displayName}</h2>
              <p className="text-[#f05a5a] font-semibold tracking-wider uppercase text-sm">{displayDesignation}</p>
            </div>
          </div>

          {/* Right Column - Text */}
          <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center">
            <div className="prose prose-slate max-w-none">
              {paragraphs.map((para: string, idx: number) => (
                <p key={idx} className="text-slate-700 leading-relaxed font-medium mb-6 text-justify text-[15px]">
                  {para}
                </p>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
