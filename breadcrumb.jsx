import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative h-full"
    >
      {/* Card Glow Effect on Hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-b ${service.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-700`} />
      
      <div className="relative h-full bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-all duration-500 overflow-hidden flex flex-col">
        {/* Top Highlight Line */}
        <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 group-hover:bg-white/10">
              <Icon className="text-white w-7 h-7" />
            </div>
            {/* Icon decoration */}
            <div className={`absolute -inset-2 bg-gradient-to-br ${service.color} opacity-20 blur-lg rounded-full`} />
          </div>
          <Sparkles className="text-slate-600 group-hover:text-white transition-colors duration-500 opacity-0 group-hover:opacity-100" size={20} />
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all duration-300">
          {service.title}
        </h3>
        
        <p className="text-slate-400 mb-8 leading-relaxed text-sm">
          {service.description}
        </p>

        {/* Stats Grid - "Bento" Style */}
        <div className="grid grid-cols-3 gap-2 mb-8">
          {service.stats.map((stat, idx) => (
            <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-3 text-center hover:bg-white/10 transition-colors duration-300">
              <div className={`text-sm font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium mt-1 truncate">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto space-y-6">
          <div className="space-y-3">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3 group/item">
                <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 mt-0.5 opacity-80 group-hover/item:opacity-100 transition-opacity`}>
                  <Check className="text-white w-3 h-3" strokeWidth={3} />
                </div>
                <span className="text-sm text-slate-400 group-hover/item:text-slate-300 transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white hover:text-slate-950 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn">
            <span>Explore Strategy</span>
            <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;