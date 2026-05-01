import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, BarChart3, TrendingUp, Search, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: "instagram-growth",
      title: "Instagram Growth",
      desc: "Cultivate a loyal community. We blend organic engagement strategies with algorithmic mastery to turn your followers into fans.",
      icon: Instagram,
      gradient: "from-pink-500 to-rose-500"
    },
    {
      id: "meta-ads",
      title: "Meta Ads",
      desc: "Stop guessing, start scaling. We use proprietary ad frameworks and behavioral data to maximize your ROAS.",
      icon: Target,
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      id: "local-seo",
      title: "Local SEO (GMB)",
      desc: "Dominate your neighborhood. We optimize your local footprint to ensure you're the first choice when customers search near them.",
      icon: Search,
      gradient: "from-orange-500 to-amber-500"
    },
    {
      id: "content-strategy",
      title: "Content Strategy",
      desc: "Narratives that sell. We build data-backed content plans that align with your business goals and speak to your audience.",
      icon: BarChart3,
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#F5F5F8] relative">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="text-center mb-20">
          <span className="text-primary font-bold tracking-widest text-sm uppercase mb-3 block">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Scale</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Our specialized services are engineered to address the core challenges of modern business growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
           {services.map((service, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: i * 0.1 }}
               className="group relative"
             >
               <div className="h-full bg-white p-8 rounded-2xl border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-8 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="text-primary-foreground" size={28} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <Link 
                    to={`/services/${service.id}`}
                    className="inline-flex items-center gap-2 text-primary font-bold text-sm bg-primary/10 px-6 py-2.5 rounded-lg hover:bg-primary hover:text-white transition-all"
                  >
                    Details
                  </Link>
               </div>
             </motion.div>
           ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
