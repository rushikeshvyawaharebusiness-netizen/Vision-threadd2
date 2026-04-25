import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20 min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="bg-slate-950 py-24 relative overflow-hidden border-b border-slate-800">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
         <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              We Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Vision Thread</span>
            </motion.h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Founded in 2024, we are the new vanguard of digital excellence.
            </p>
         </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg prose-invert mx-auto mb-16">
              <p className="text-lg leading-relaxed text-slate-400 mb-6">
                <strong className="text-white">Vision Thread</strong> was established in 2024 with a singular mission: to strip away the noise of traditional marketing and replace it with pure, data-backed signal. In a world saturated with content, we noticed that businesses weren't failing because they lacked quality—they were failing because they lacked direction.
              </p>
              <p className="text-lg leading-relaxed text-slate-400 mb-6">
                We believe that every brand has a thread—a narrative line that connects their deepest values to their customer's greatest needs. Our job is to find that thread and weave it into a tapestry of digital dominance. From aesthetic Instagram feeds that captivate to Meta Ads that convert with surgical precision, we don't just execute campaigns; we build legacies.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Speed & Agility", text: "Born in 2024, we are native to the current algorithm. We move faster than legacy agencies." },
                { icon: Award, title: "Excellence First", text: "We don't do 'good enough'. Every pixel, every caption, and every strategy is crafted to perfection." },
                { icon: Heart, title: "Client Obsessed", text: "Your growth is our only KPI. We partner with ambitious brands who are ready to scale." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800 hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 mb-6 border border-blue-500/20">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;