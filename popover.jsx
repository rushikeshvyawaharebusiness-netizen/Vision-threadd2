import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Instagram, Target, MapPin, FileText, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 'instagram-growth',
      icon: Instagram,
      title: 'Instagram Growth',
      description: 'Cultivate a loyal community. We blend organic engagement strategies with algorithmic mastery.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 'meta-ads',
      icon: Target,
      title: 'Meta Ads',
      description: 'Stop guessing, start scaling. Proprietary ad frameworks utilizing behavioral data.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      id: 'local-seo',
      icon: MapPin,
      title: 'Local SEO',
      description: 'Dominate your neighborhood. Optimize your local footprint to be the first choice.',
      color: 'from-orange-500 to-amber-500',
    },
    {
      id: 'content-strategy',
      icon: FileText,
      title: 'Content Strategy',
      description: 'Narratives that sell. Data-backed content plans that align with your business goals.',
      color: 'from-emerald-500 to-teal-500',
    }
  ];

  return (
    <section id="services" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none"></div>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Services Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Scale</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Link to={`/services/${service.id}`} key={index}>
              <motion.div
                whileHover={{ y: -10 }}
                className="h-full bg-slate-900/50 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:border-blue-500/50 transition-all duration-300 group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-white group-hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;