import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Static classes for dark theme header
  const navTextColor = 'text-slate-200 hover:text-white';
  const logoClass = ''; // Logo is already white and transparent, no filter needed
  const headerBg = 'bg-slate-950/95 backdrop-blur-md shadow-md py-3 md:py-4'; // Always dark
  const buttonClass = 'bg-white text-blue-600 hover:bg-blue-50'; // Button remains consistent
  const mobileMenuButtonColor = 'text-white'; // Mobile menu icon remains white

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            {/* Mobile Logo */}
            <img 
              src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
              alt="Vision Thread" 
              className={`h-16 w-auto md:hidden transition-all duration-300 ${logoClass}`}
            />
            {/* Tablet Logo */}
            <img 
              src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
              alt="Vision Thread" 
              className={`hidden md:block lg:hidden h-20 w-auto transition-all duration-300 ${logoClass}`}
            />
            {/* Desktop Logo */}
            <img 
              src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
              alt="Vision Thread" 
              className={`hidden lg:block h-24 w-auto transition-all duration-300 ${logoClass}`}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('services')}
              className={`transition-colors duration-200 font-medium text-sm ${navTextColor}`}
            >
              Services
            </button>
            <button
              onClick={() => handleNavClick('portfolio')}
              className={`transition-colors duration-200 font-medium text-sm ${navTextColor}`}
            >
              Portfolio
            </button>
            
            <Link
              to="/contact"
              className={`px-6 py-2.5 rounded-full transition-all duration-300 font-semibold text-sm ${buttonClass}`}
            >
              Get In Touch
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden transition-colors ${mobileMenuButtonColor}`}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 py-4 absolute top-full left-0 right-0 shadow-2xl"
            >
              <div className="flex flex-col gap-4 p-4">
                <button
                  onClick={() => handleNavClick('services')}
                  className="text-slate-300 hover:text-blue-400 transition-colors duration-200 font-medium text-left px-2"
                >
                  Services
                </button>
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="text-slate-300 hover:text-blue-400 transition-colors duration-200 font-medium text-left px-2"
                >
                  Portfolio
                </button>
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-medium shadow-lg shadow-blue-500/20 text-center"
                >
                  Get In Touch
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;