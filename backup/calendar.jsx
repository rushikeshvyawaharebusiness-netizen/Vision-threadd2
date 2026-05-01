import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Instagram, Target, MapPin, ArrowUpRight, Plus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const { toast } = useToast();

  const handleProjectClick = () => {
    toast({
      title: "View Case Study",
      description: "🚧 Full case study view is coming soon! 🚀"
    });
  };

  const filters = [
    { id: 'all', label: 'All Projects', icon: Layers },
    { id: 'instagram', label: 'Instagram', icon: Instagram },
    { id: 'meta-ads', label: 'Meta Ads', icon: Target },
    { id: 'gmb', label: 'GMB Google My Business', icon: MapPin },
  ];

  const projects = [
    // Instagram Projects
    {
      id: 0, // New ID for first item
      category: 'instagram',
      title: 'Dr. Yogita Rohakale',
      tag: 'Beauty & Wellness',
      stat: '35.4k Followers',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/4c3478e6f17ca88a752ba0f3cb3f27fa.png'
    },
    {
      id: 1,
      category: 'instagram',
      title: 'The Bombay Skin Clinic',
      tag: 'Aesthetic Clinic',
      stat: '50.3k Followers',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/e5ad72b3fa2a8eed63bdd11948083199.png'
    },
    {
      id: 2,
      category: 'instagram',
      title: 'Golden Youth Clinic',
      tag: 'Cosmetology',
      stat: '10.1k Followers',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/75271fb2238e0bf6b2a534f4e90f1de1.png'
    },
    {
      id: 3,
      category: 'instagram',
      title: 'Nashik Foodee',
      tag: 'Food Influencer',
      stat: '30.3k Followers',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/88024f720ae3499265008c71db90ed01.png'
    },
    // Meta Ads Projects - Replaced with single screenshot
    {
      id: 4,
      category: 'meta-ads',
      title: 'High-Performance Campaigns',
      tag: 'Lead Generation',
      stat: '20,738 Results',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/4db0458e75a07cac448ab547f280dedb.png'
    },
    // GMB Projects
    {
      id: 7,
      category: 'gmb',
      title: 'Local Search Dominance',
      tag: 'Restaurant SEO',
      stat: 'Top 3 Local Ranking',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2831c8c5fc3312b1e8cd521ae861668e.webp'
    },
     {
      id: 8,
      category: 'gmb',
      title: 'Map Pack Visibility',
      tag: 'Local Discovery',
      stat: 'Increased Footfall',
      image: 'https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/a155142a334781ed801e1584821f283d.webp'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-32 bg-slate-50 relative overflow-hidden">
       {/* Sophisticated Background Pattern */}
       <div className="absolute inset-0" style={{
         backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
         backgroundSize: '40px 40px',
         opacity: 0.3
       }}></div>
       <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-transparent to-slate-50"></div>
       
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-3 block">Selected Works</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
              Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Excellence</span>
            </h2>
          </motion.div>

          {/* Premium Filter Toggles */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-2 bg-white p-1.5 rounded-full shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            {filters.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 relative ${
                    isActive ? 'text-white' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-slate-900 rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <f.icon size={14} />
                    {f.label}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Masonry-style Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 bg-white border border-slate-100"
                onClick={handleProjectClick}
              >
                {/* Image Container */}
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  {/* Overlay Gradient - only subtle darkening */}
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-500" />
                </div>

                {/* Content Area - Fixed Below Image */}
                <div className="p-6 relative bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-1 block">
                        {project.tag}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">Key Result</span>
                    <span className="text-sm font-bold text-slate-900">{project.stat}</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center">
            <button onClick={handleProjectClick} className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold transition-colors">
                <Plus size={18} />
                <span>Load More Case Studies</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;