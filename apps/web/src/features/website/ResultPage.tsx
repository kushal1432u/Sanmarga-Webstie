import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import api from '../../lib/api';

export default function ResultPage() {
  const { examType } = useParams(); // 'I-PUC' or 'II-PUC'
  const normalizedExamType = examType?.replace('-', ' ') || 'II PUC'; // Convert to 'I PUC' or 'II PUC'
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  
  // Data for the active year
  const [activeBatch, setActiveBatch] = useState<any>(null);
  const [topStudents, setTopStudents] = useState<any[]>([]);
  
  // All batches for the bottom accomplishments grid
  const [allBatches, setAllBatches] = useState<any[]>([]);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch all batch summaries to build the bottom grid
        const batchRes = await api.get(`/website/batch-results?active=true`);
        let batches = batchRes.data.data || [];
        
        // Filter by the current exam type (I PUC vs II PUC)
        batches = batches.filter((b: any) => b.examType === normalizedExamType);
        // Sort descending by year
        batches.sort((a: any, b: any) => b.year.localeCompare(a.year));
        
        setAllBatches(batches);

        // Determine which year to show
        let currentBatch = null;
        if (batches.length > 0) {
          // If we have a selected year, see if it exists in the current exam type batches
          const foundBatch = batches.find((b: any) => b.year === selectedYear);
          if (foundBatch) {
             currentBatch = foundBatch;
          } else {
             currentBatch = batches[0]; // Latest by default
             setSelectedYear(currentBatch.year); // Reset selected year to the latest valid one
          }
        } else {
          // No batches found for this exam type
          setSelectedYear(null);
        }
        setActiveBatch(currentBatch);

        // Fetch students for the active year and examType
        if (currentBatch) {
          const studentRes = await api.get('/website/results?active=true');
          const allStudents = studentRes.data.data || [];
          
          // Filter to Toppers for this specific year and examType
          const filteredStudents = allStudents.filter((s: any) => 
            s.isTopper && 
            s.examType === normalizedExamType && 
            s.year === currentBatch.year
          );
          
          // Sort by percentage/marks
          filteredStudents.sort((a: any, b: any) => b.percentage - a.percentage);
          setTopStudents(filteredStudents.slice(0, 3)); // Only take top 3
        }

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [normalizedExamType, selectedYear]);


  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  // Calculate percentages based on total students and batch counts
  const calcPercent = (count: number, total: number) => {
    if (!total || total === 0) return 0;
    return ((count / total) * 100).toFixed(2);
  };

  return (
    <div className="bg-white min-h-screen pt-20 font-sans text-slate-800">
      
      {/* 1. Hero Section (UNCOVER EXCELLENCE) */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex flex-col items-center justify-center overflow-hidden bg-[#e0e1e6]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1920&q=80" 
            alt="Results Background" 
            className="w-full h-full object-cover opacity-[0.15]"
          />
        </div>
        
        {/* Huge I PUC or II PUC text in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden flex justify-center pointer-events-none select-none z-10">
          <span 
            className="text-[120px] md:text-[250px] lg:text-[300px] font-bold whitespace-nowrap"
            style={{ 
              WebkitTextStroke: '2px rgba(0,0,0,0.05)',
              color: 'transparent',
              fontFamily: 'var(--font-display)'
            }}
          >
            {normalizedExamType.replace(' ', '  ')}
          </span>
        </div>

        <div className="relative z-20 text-center px-4 pt-10">
          <h1 className="text-5xl md:text-7xl lg:text-[90px] font-bold text-[#3d322c] leading-none tracking-widest uppercase">
            UNCOVER<br/>EXCELLENCE
          </h1>
        </div>
      </section>

      {/* 2. Top 3 Students Section (Dark background) */}
      <section className="w-full bg-[#2a2624] py-16 md:py-24 relative overflow-hidden">
        {/* Vertical text on sides */}
        <div className="hidden lg:block absolute left-4 top-0 bottom-0 pointer-events-none opacity-10 font-bold text-white text-[150px] whitespace-nowrap" style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}>
          I P U C
        </div>
        <div className="hidden lg:block absolute right-4 top-0 bottom-0 pointer-events-none opacity-10 font-bold text-white text-[150px] whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
          T R A C K R E C O R D
        </div>

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
           {topStudents.length > 0 ? (
             <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 lg:gap-20">
               {topStudents.map((student, idx) => (
                 <div key={student._id || idx} className="flex flex-col items-center">
                   <div className="w-[200px] h-[250px] md:w-[260px] md:h-[320px] bg-slate-800 border-b-[8px] border-[#3b3c8f] overflow-hidden mb-6">
                      <img 
                        src={student.photo || 'https://ui-avatars.com/api/?name=' + student.studentName + '&background=random'} 
                        alt={student.studentName}
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      />
                   </div>
                   <h3 className="text-white text-lg font-bold mb-1">{student.studentName}</h3>
                   <div className="text-center text-[#d1d5db] text-xs space-y-0.5 tracking-wider font-semibold uppercase">
                      <p>{student.marks || `${student.percentage}%`}</p>
                      <p>{student.subject || student.stream}</p>
                   </div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="text-center text-slate-400">No topper data found for {selectedYear}</div>
           )}
        </div>
      </section>

      {/* 3. Aggregate Stats Section */}
      <section className="w-full bg-[#e8e9ec] py-16 md:py-24">
         <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#3d322c] mb-16 tracking-widest">
              Your Unmatched track record
            </h2>

            {activeBatch ? (
              <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-32 mb-20">
                 
                 {/* Circular Chart */}
                 <div className="relative">
                    <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-[12px] border-[#3d322c] flex items-center justify-center relative shadow-xl bg-white z-10">
                       <div className="text-center">
                          <p className="text-3xl md:text-4xl font-bold text-[#3d322c] leading-none">{activeBatch.distinctions}</p>
                          <div className="w-16 h-[1px] bg-slate-300 mx-auto my-3"></div>
                          <p className="text-3xl md:text-4xl font-bold text-[#3d322c] leading-none">{activeBatch.totalStudents}</p>
                          <p className="text-xs text-slate-500 mt-2 tracking-widest">students</p>
                       </div>
                    </div>
                    {/* Shadow crescent decoration */}
                    <div className="absolute -top-4 -left-4 w-48 h-48 md:w-56 md:h-56 rounded-full bg-black/10 z-0"></div>
                 </div>

                 {/* Percentage Text block */}
                 <div className="text-left space-y-8">
                    <div>
                      <h3 className="text-[#3b3c8f] text-4xl md:text-5xl font-bold mb-1">{calcPercent(activeBatch.distinctions, activeBatch.totalStudents)}%</h3>
                      <p className="text-sm font-semibold text-slate-600">of the students have secured Distinctions</p>
                    </div>
                    <div>
                      <h3 className="text-[#3b3c8f] text-4xl md:text-5xl font-bold mb-1">{calcPercent(activeBatch.above95, activeBatch.totalStudents)}%</h3>
                      <p className="text-sm font-semibold text-slate-600">students ({activeBatch.above95}) have secured 95% and above</p>
                    </div>
                    <div>
                      <h3 className="text-[#3b3c8f] text-4xl md:text-5xl font-bold mb-1">{calcPercent(activeBatch.above90, activeBatch.totalStudents)}%</h3>
                      <p className="text-sm font-semibold text-slate-600">students ({activeBatch.above90}) have secured 90% and above</p>
                    </div>
                 </div>

              </div>
            ) : (
              <div className="text-center text-slate-500 mb-20">No aggregate data found for {selectedYear}</div>
            )}

            {/* 4. Tables */}
            {activeBatch && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 max-w-5xl mx-auto">
                 
                 {/* State Rank Table */}
                 <div className="bg-[#e0e1e6] border border-slate-300 shadow-sm">
                   <div className="bg-[#e8e9ec] p-3 text-center border-b border-slate-300">
                     <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Details of State Rank</h4>
                   </div>
                   <div className="grid grid-cols-3 bg-[#e8e9ec] p-2 text-[10px] font-bold text-center border-b border-slate-300">
                     <div>Particulars</div>
                     <div>Marks</div>
                     <div>No. of Students</div>
                   </div>
                   <div className="divide-y divide-slate-300 bg-white">
                      {(activeBatch.stateRanks || []).map((r: any, idx: number) => (
                        <div key={idx} className={`grid grid-cols-3 p-3 text-xs font-bold text-center ${idx % 2 === 0 ? 'bg-white' : 'bg-[#e8e9ec]'}`}>
                          <div>Rank {r.rank}</div>
                          <div>{r.marks}</div>
                          <div>{r.noOfStudents}</div>
                        </div>
                      ))}
                   </div>
                   <div className="grid grid-cols-3 bg-[#69605b] p-3 text-xs font-bold text-white text-center">
                     <div>Total</div>
                     <div></div>
                     <div>{(activeBatch.stateRanks || []).reduce((acc: number, r: any) => acc + r.noOfStudents, 0)}</div>
                   </div>
                 </div>

                 {/* Centum Table */}
                 <div className="bg-[#e0e1e6] border border-slate-300 shadow-sm">
                   <div className="bg-[#e8e9ec] p-3 text-center border-b border-slate-300">
                     <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Details of Centum</h4>
                   </div>
                   <div className="grid grid-cols-2 bg-[#e8e9ec] p-2 text-[10px] font-bold text-center border-b border-slate-300">
                     <div>Subject</div>
                     <div>Centum</div>
                   </div>
                   <div className="divide-y divide-slate-300 bg-white">
                      {(activeBatch.centums || []).map((c: any, idx: number) => (
                        <div key={idx} className={`grid grid-cols-2 p-3 text-xs font-bold text-center ${idx % 2 === 0 ? 'bg-white' : 'bg-[#e8e9ec]'}`}>
                          <div>{c.subject}</div>
                          <div>{c.count}</div>
                        </div>
                      ))}
                   </div>
                   <div className="grid grid-cols-2 bg-[#69605b] p-3 text-xs font-bold text-white text-center">
                     <div>Total</div>
                     <div>{(activeBatch.centums || []).reduce((acc: number, c: any) => acc + c.count, 0)}</div>
                   </div>
                 </div>

              </div>
            )}
         </div>
      </section>

      {/* 5. Accomplishments Grid (Year Selector) */}
      <section className="w-full bg-[#2a2624] py-16 md:py-24">
         <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-white text-center mb-16 tracking-widest">
              Accomplishments
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-4">
               {allBatches.map((batch: any, index: number) => (
                 <div key={batch._id} className="text-center group relative cursor-pointer" onClick={() => setSelectedYear(batch.year)}>
                   <h3 className={`text-sm md:text-base font-bold transition-colors ${selectedYear === batch.year ? 'text-[#008f9b]' : 'text-white hover:text-slate-300'}`}>
                     Result {batch.year}
                   </h3>
                   <div className="w-[1px] h-12 bg-slate-700 absolute right-0 top-1/2 -translate-y-1/2 hidden md:block"></div>
                 </div>
               ))}
            </div>

            {/* The cyan line underneath the grid as shown in the mockup */}
            <div className="mt-16 w-full h-[2px] bg-slate-700 relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[4px] -mt-[1px] bg-[#008f9b]"></div>
            </div>
         </div>
      </section>

    </div>
  );
}
