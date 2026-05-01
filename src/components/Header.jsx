import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'Careers', href: '/careers' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <Link to="/" className="relative z-10">
          <img 
            src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
            alt="Vision Thread" 
            className="h-10 md:h-12 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
           {navLinks.map((link) => (
             <Link 
               key={link.name} 
               to={link.href}
               className="text-sm font-bold text-foreground hover:text-primary transition-colors"
             >
               {link.name}
             </Link>
           ))}
           <Link 
             to="/contact" 
             className="bg-primary hover:bg-secondary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-md"
           >
             Get Started
           </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-foreground relative z-10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 bg-background p-6 flex flex-col justify-center items-center gap-8 md:hidden"
            >
               {navLinks.map((link) => (
                 <Link 
                   key={link.name} 
                   to={link.href}
                   className="text-2xl font-bold text-foreground hover:text-primary"
                 >
                   {link.name}
                 </Link>
               ))}
               <Link 
                 to="/contact" 
                 className="w-full bg-primary hover:bg-secondary text-primary-foreground py-4 rounded-lg text-center font-bold text-lg"
               >
                 Get Started
               </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
