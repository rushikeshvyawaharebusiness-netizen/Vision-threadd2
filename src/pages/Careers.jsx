import React from 'react';
import { motion } from 'framer-motion';

const Careers = () => {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8">Join the <span className="text-primary">Thread</span></h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
            We're always looking for talented individuals who are passionate about digital marketing, creativity, and results.
          </p>

          <div className="space-y-6">
            {[
              { title: "Social Media Manager", type: "Full-time / Remote", location: "Nashik / Remote" },
              { title: "Content Strategist", type: "Full-time", location: "Nashik" },
              { title: "Performance Marketing Specialist", type: "Contract", location: "Remote" }
            ].map((job, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-border flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary shadow-sm hover:shadow-md transition-all cursor-pointer group">
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                       <span>{job.type}</span>
                       <span>•</span>
                       <span>{job.location}</span>
                    </div>
                  </div>
                  <button className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-3 rounded-xl font-bold transition-all">
                    Apply Now
                  </button>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 bg-primary rounded-3xl text-center">
             <h2 className="text-3xl font-bold mb-4 text-primary-foreground">Don't see your role?</h2>
             <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
                We're always open to meeting brilliant people. Send us your portfolio and tell us how you can help Vision Thread grow.
             </p>
             <a href="mailto:connectwithvisionthread@gmail.com" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-white/90 transition-all inline-block">
                General Inquiry
             </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Careers;
