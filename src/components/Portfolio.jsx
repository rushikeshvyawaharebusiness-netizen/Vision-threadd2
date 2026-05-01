import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Rocket, Globe, Zap } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "Aura Luxury Real Estate",
      category: "Lead Generation & Meta Ads",
      stats: "240+ Leads | ₹8cr+ Revenue Generated",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
      color: "blue"
    },
    {
      title: "Zenith Fitness Chain",
      category: "Instagram Growth & Content",
      stats: "15k+ Followers | 2.4M Reel Reach",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
      color: "purple"
    },
    {
      title: "The Artisan Bakery",
      category: "Local SEO & GMB",
      stats: "#1 Organic Rank | 45% Call Increase",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
      color: "orange"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="max-w-xl">
              <span className="text-primary font-bold tracking-widest text-sm uppercase mb-3 block">Success Stories</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Results</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Take a look at how we've helped brands across different industries break through the digital noise.
              </p>
           </div>
           <button className="text-foreground font-bold flex items-center gap-2 hover:text-primary transition-all border-b border-foreground hover:border-primary pb-1">
              View All Case Studies <ExternalLink size={18} />
           </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {projects.map((project, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 40 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: i * 0.1 }}
               className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-md"
             >
                <div className="aspect-[4/5] relative overflow-hidden">
                   <img 
                     src={project.image} 
                     alt={project.title}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />
                   
                   <div className="absolute bottom-0 left-0 w-full p-8">
                      <p className="text-primary-foreground font-bold text-sm mb-2 uppercase tracking-widest">{project.category}</p>
                      <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                      <div className="flex items-center gap-2 text-white/90 font-medium py-2 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/10 inline-flex">
                         <Zap size={16} fill="yellow" className="text-yellow-400" />
                         <span className="text-sm">{project.stats}</span>
                      </div>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
