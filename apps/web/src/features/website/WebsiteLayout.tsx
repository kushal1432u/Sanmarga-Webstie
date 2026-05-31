import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, ChevronDown, GraduationCap } from 'lucide-react';

const navLinks = [
  { label: 'About Us', path: '/about', hasDropdown: true },
  { label: 'Academics', path: '/academics', hasDropdown: true },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Events', path: '/events' },
  { label: 'Result', path: '/results/II-PUC', hasDropdown: true },
  { label: 'Alumni', path: '/alumni' },
  { label: 'Contact Us', path: '/contact' },
];

export default function WebsiteLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {/* Top Green Border */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#2c402d] z-[60]"></div>

      {/* Navbar */}
      <motion.nav
        className={`fixed top-1 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-200 ${
          scrolled ? 'shadow-md' : 'shadow-sm'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-28">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group py-2">
              <img src="/logo.png" alt="Sanmarg Logo" className="h-16 lg:h-24 w-auto object-contain scale-110 origin-left" />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-2 lg:gap-4 ml-auto mr-6">
              {navLinks.map((link) => (
                <div key={link.path} className="relative group">
                  <Link
                    to={link.path}
                    className="flex items-center gap-1 px-2 py-2 text-[13px] font-semibold text-[#3b3c8f] hover:text-[#2c2c6d] transition-colors"
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-80" strokeWidth={3} />}
                  </Link>
                  
                  {/* Dropdown Indicator Line */}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#3b3c8f] group-hover:w-full transition-all duration-300"></div>

                  {/* Dropdown Menu */}
                  {link.hasDropdown && (
                    <div className="absolute top-full left-0 w-48 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white border border-gray-100 shadow-xl rounded-lg py-2 flex flex-col">
                        {link.label === 'About Us' ? (
                          <>
                            <Link to="/about" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">College</Link>
                            <Link to="/chairmans-message" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Chairman's Message</Link>
                            <Link to="/cofounders-message" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Co-Founder's Message</Link>
                          </>
                        ) : link.label === 'Academics' ? (
                          <>
                            <Link to="/courses" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Courses</Link>
                            <Link to="/teaching-staff" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Faculty & Staff</Link>
                            <Link to="/results" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Results</Link>
                          </>
                        ) : link.label === 'Result' ? (
                          <>
                            <Link to="/results/I-PUC" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">I PUC</Link>
                            <Link to="/results/II-PUC" className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">II PUC</Link>
                          </>
                        ) : (
                          <>
                            <Link to={link.path} className="px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-[#3b3c8f]">Overview</Link>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                to="/admissions"
                className="px-6 py-2.5 bg-[#4244a6] hover:bg-[#343585] text-white text-[13px] font-semibold transition-colors shadow-sm"
              >
                Change the World
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-[#3b3c8f] p-2">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="flex justify-between items-center px-4 py-3 rounded-lg text-sm font-semibold text-[#3b3c8f] hover:bg-indigo-50 transition-colors">
                    {link.label}
                    {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>
                ))}
                <div className="pt-4 mt-2 border-t border-gray-100">
                  <Link to="/admissions" className="block text-center px-4 py-3 bg-[#4244a6] text-white text-sm font-semibold rounded-lg shadow-sm">
                    Change the World
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-[var(--color-bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <img src="/logo.png" alt="Sanmarg Logo" className="h-24 w-auto object-contain scale-110 origin-left" />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">India's premier AI-powered smart campus, dedicated to academic excellence and innovation since 1995.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800 mb-4">Quick Links</h4>
              <div className="space-y-2.5">
                {['About Us', 'Departments', 'Admissions', 'Placements', 'Research'].map((link) => (
                  <a key={link} href="#" className="block text-sm text-slate-600 hover:text-indigo-600 transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Academics */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800 mb-4">Academics</h4>
              <div className="space-y-2.5">
                {['Programs', 'Library', 'Calendar', 'Examinations', 'Results'].map((link) => (
                  <a key={link} href="#" className="block text-sm text-slate-600 hover:text-indigo-600 transition-colors">{link}</a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800 mb-4">Contact</h4>
              <div className="space-y-2.5 text-sm text-slate-600">
                <p>Sanmarga University Campus</p>
                <p>Knowledge Park, Bangalore</p>
                <p>Karnataka - 560100</p>
                <p className="text-indigo-600">info@sanmarga.edu</p>
                <p>+91 80 1234 5678</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">© 2026 Sanmarga University. All Rights Reserved.</p>
            <p className="text-xs text-slate-600">
              Powered by <span className="text-indigo-600 font-semibold">EDUVERSE X</span> — AI University Operating System
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
