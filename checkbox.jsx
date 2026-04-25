import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Target, Zap, BarChart2 } from 'lucide-react';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-indigo-500/20 rounded-full blur-[100px]" />
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>
      
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 text-blue-200 px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase mb-8"
              >
                <Zap size={14} className="text-yellow-400" />
                <span>Next Gen Digital Marketing</span>
              </motion.div>

              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tight">
                Scale Your Brand <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                  Beyond Limits
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
                We fuse data intelligence with creative brilliance. Elevate your Instagram, Meta Ads, and Local Presence with precision strategies.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 mb-16">
                <button
                  onClick={scrollToServices}
                  className="bg-white text-slate-950 px-8 py-4 rounded-xl hover:bg-blue-50 transition-all duration-300 font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2 group"
                >
                  <span>Explore Services</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => document.getElementById('footer').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 rounded-xl font-bold text-white border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
                >
                  Contact Us
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">150+</div>
                  <div className="text-sm text-slate-400 font-medium">Clients Scaled</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">300%</div>
                  <div className="text-sm text-slate-400 font-medium">Avg. Growth</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">98%</div>
                  <div className="text-sm text-slate-400 font-medium">Retention</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              {/* Abstract decorative elements */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30 animate-pulse"></div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm">
                <img 
                  alt="Dashboard analytics visualization" 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
                  className="w-full h-auto object-cover opacity-80 mix-blend-overlay hover:mix-blend-normal transition-all duration-700 hover:scale-105"
                />
                
                {/* Floating Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="absolute top-8 right-8 bg-slate-900/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-xl max-w-[180px]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <BarChart2 size={20} className="text-blue-400" />
                    </div>
                    <span className="text-sm font-semibold text-white">Reach</span>
                  </div>
                  <div className="text-2xl font-bold text-white">+12.5M</div>
                  <div className="text-xs text-green-400 mt-1 flex items-center gap-1">
                    <TrendingUp size={12} /> 24% increase
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute bottom-8 left-8 bg-white p-4 rounded-xl shadow-2xl max-w-[200px]"
                >
                   <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Target size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-semibold uppercase">Conversion</div>
                      <div className="text-lg font-bold text-slate-900">4.8%</div>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-[75%] h-full rounded-full" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;