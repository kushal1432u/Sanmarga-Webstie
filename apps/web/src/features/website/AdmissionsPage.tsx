import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, FileText, Calendar, Award, ArrowRight, HelpCircle, Clock, GraduationCap } from 'lucide-react';

export default function AdmissionsPage() {
  const steps = [
    { step: 1, title: 'Check Eligibility', desc: 'Review program requirements and eligibility criteria for your desired course.', icon: HelpCircle },
    { step: 2, title: 'Online Application', desc: 'Fill the online application form with your academic details and upload documents.', icon: FileText },
    { step: 3, title: 'Entrance Exam', desc: 'Appear for the Sanmarga Entrance Test (SET) or submit national exam scores.', icon: Award },
    { step: 4, title: 'Interview', desc: 'Shortlisted candidates will be called for a personal interview and counseling.', icon: Calendar },
    { step: 5, title: 'Admission Offer', desc: 'Successful candidates receive admission offers with fee details and deadlines.', icon: CheckCircle },
    { step: 6, title: 'Enrollment', desc: 'Complete enrollment by paying fees and submitting original documents.', icon: GraduationCap },
  ];

  const programs = [
    { name: 'B.Tech Computer Science', duration: '4 Years', seats: 120, fee: '₹2,50,000/year' },
    { name: 'B.Tech Electronics', duration: '4 Years', seats: 90, fee: '₹2,30,000/year' },
    { name: 'B.Tech Mechanical', duration: '4 Years', seats: 90, fee: '₹2,30,000/year' },
    { name: 'MBA', duration: '2 Years', seats: 120, fee: '₹3,50,000/year' },
    { name: 'BBA', duration: '3 Years', seats: 60, fee: '₹1,80,000/year' },
    { name: 'BA LLB', duration: '5 Years', seats: 60, fee: '₹2,00,000/year' },
    { name: 'B.Sc Physics', duration: '3 Years', seats: 60, fee: '₹1,20,000/year' },
    { name: 'M.Tech CSE', duration: '2 Years', seats: 30, fee: '₹1,80,000/year' },
  ];

  const deadlines = [
    { event: 'Application Opens', date: 'January 15, 2026' },
    { event: 'Early Bird Deadline', date: 'March 31, 2026' },
    { event: 'Entrance Exam (SET)', date: 'April 20, 2026' },
    { event: 'Results Declaration', date: 'May 10, 2026' },
    { event: 'Final Application Deadline', date: 'June 15, 2026' },
    { event: 'Classes Begin', date: 'August 1, 2026' },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 relative">
        <div className="aurora" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-indigo-400 tracking-widest uppercase">Admissions 2026-27</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-3 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Begin Your <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8">Join India's premier AI-powered smart campus and transform your future.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:shadow-xl hover:shadow-indigo-500/25 transition-all group"
            >
              Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-[var(--color-bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold text-white mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            Admission Process
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="neo-card p-6 relative"
              >
                <span className="absolute top-4 right-4 text-4xl font-black text-slate-800/40">{s.step}</span>
                <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center mb-4">
                  <s.icon className="w-5.5 h-5.5 text-indigo-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs & Fees */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold text-white mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            Programs & Fee Structure
          </motion.h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/30">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider py-3 px-4">Program</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider py-3 px-4">Duration</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider py-3 px-4">Seats</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider py-3 px-4">Annual Fee</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((p, i) => (
                  <motion.tr
                    key={p.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors"
                  >
                    <td className="py-3.5 px-4 text-sm font-medium text-white">{p.name}</td>
                    <td className="py-3.5 px-4 text-sm text-slate-400">{p.duration}</td>
                    <td className="py-3.5 px-4 text-sm text-slate-400">{p.seats}</td>
                    <td className="py-3.5 px-4 text-sm font-semibold text-indigo-400">{p.fee}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-[var(--color-bg-surface)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold text-white mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            Important Dates
          </motion.h2>
          <div className="space-y-4">
            {deadlines.map((d, i) => (
              <motion.div
                key={d.event}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/20 border border-slate-700/20"
              >
                <Clock className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{d.event}</p>
                </div>
                <span className="text-sm font-semibold text-indigo-400">{d.date}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
