import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-foreground text-white pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="lg:pr-8">
            <Link to="/">
              {/* Mobile Logo */}
              <img 
                 src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
                 alt="Vision Thread" 
                 className="h-16 w-auto md:hidden mb-6"
               />
               {/* Tablet Logo */}
               <img 
                 src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
                 alt="Vision Thread" 
                 className="hidden md:block lg:hidden h-20 w-auto mb-6"
               />
               {/* Desktop Logo */}
               <img 
                 src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
                 alt="Vision Thread" 
                 className="hidden lg:block h-24 w-auto mb-6"
               />
            </Link>
            <p className="text-white/70 mb-8 leading-relaxed text-sm">
              Transforming ambitious businesses through data-driven digital marketing strategies.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/visionthreadd?igsh=dDZqOXdtNzBrbDFh" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/5 p-3 rounded-xl border border-white/10 hover:text-pink-500 hover:bg-white/10 transition-all"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <span className="text-white font-bold mb-6 block">Services</span>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/services/instagram-growth" className="hover:text-primary transition-colors">Instagram Growth</Link></li>
              <li><Link to="/services/meta-ads" className="hover:text-primary transition-colors">Meta Ads</Link></li>
              <li><Link to="/services/local-seo" className="hover:text-primary transition-colors">Local SEO</Link></li>
              <li><Link to="/services/content-strategy" className="hover:text-primary transition-colors">Content Strategy</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-white font-bold mb-6 block">Company</span>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Vision Thread</Link></li>
              <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <span className="text-white font-bold mb-6 block">Get in Touch</span>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-white/70 text-sm">
                 <Mail size={16} className="mt-1 flex-shrink-0" />
                 <span>connectwithvisionthread@gmail.com</span>
              </li>
              <li className="flex items-start gap-4 text-white/70 text-sm">
                 <Phone size={16} className="mt-1 flex-shrink-0" />
                 <span>+91 8983866861</span>
              </li>
              <li className="flex items-start gap-4 text-white/70 text-sm">
                 <MapPin size={16} className="mt-1 flex-shrink-0" />
                 <span>Vision Thread, Pokar Sagar Row House No. 01, In Front Of Lilavati Hospital, Behind Reliance Petrol Pump, Meri - Mhasrul, Dindori Road, Nashik - 422004</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} Vision Thread. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-medium text-white/50">
             <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
