import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Play } from 'lucide-react';
import HeroImage from './HeroImage';

const Hero = () => {
  return (
    <div id="home" className="relative min-h-[90vh] flex items-center bg-background overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-border text-primary mb-6 shadow-sm">
               <HeroImage />
               <span className="text-xs font-bold tracking-widest uppercase">The Growth Engine for Brands</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-[1.1]">
              We Weave <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Digital Dominance
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Transforming biological businesses into digital giants. We engineer high-performance marketing ecosystems that drive revenue, not just likes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
               <a 
                 href="#contact" 
                 className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-lg"
               >
                 Book Strategy Session
                 <ArrowRight size={20} />
               </a>
               <button 
                 className="px-8 py-4 rounded-lg font-bold text-lg text-foreground border border-border hover:bg-muted transition-all flex items-center justify-center gap-3"
               >
                 <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Play size={14} fill="white" />
                 </div>
                 Portfolio Case Study
               </button>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-border pt-8">
               <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                  ))}
               </div>
               <div>
                  <p className="text-foreground font-bold">50+ Brands Scaled</p>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider">Trusted digital partner</p>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
             {/* Abstract Hero Image Placeholder/Graphic */}
             <div className="relative z-10 bg-white p-4 rounded-2xl border border-border shadow-2xl">
                <img 
                  src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
                  alt="Vision Thread Hero" 
                  className="rounded-xl w-full h-auto"
                />
             </div>
             
             {/* Floating Elements */}
             <div className="absolute -top-10 -right-10 bg-white/90 backdrop-blur-xl p-6 rounded-2xl border border-border shadow-lg z-20 animate-bounce-slow">
                <p className="text-primary font-bold">384% ROI</p>
                <p className="text-muted-foreground text-xs">Avg. Campaign Growth</p>
             </div>
             
             <div className="absolute -bottom-6 -left-10 bg-white/90 backdrop-blur-xl p-6 rounded-2xl border border-border shadow-lg z-20">
                <div className="flex gap-1 mb-2">
                   {[1,2,3,4,5].map(i => <div key={i} className="w-2 h-2 rounded-full bg-yellow-400" />)}
                </div>
                <p className="text-foreground text-xs font-bold">Top Rated Agency</p>
             </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
