import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-24 pb-16 bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-8">About <span className="text-primary">Vision Thread</span></h1>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Vision Thread is a next-generation digital marketing agency based in Nashik. We specialize in engineering growth for ambitious brands through data-driven strategies and creative excellence.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission is simple: to weave your brand's vision into the fabric of the digital world, creating connections that convert and growth that lasts.
              </p>
            </div>
            <div className="bg-white aspect-video rounded-3xl border border-border flex items-center justify-center p-8 shadow-sm">
               <img 
                 src="https://horizons-cdn.hostinger.com/0d9090ae-6062-4c6f-8840-59050f26bcc9/2145c77db5f59e32edcce18a38a21763.png" 
                 alt="Vision Thread" 
                 className="w-full h-auto"
               />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 mb-16">
            {[
              { label: "Founded", value: "2023" },
              { label: "Success Rate", value: "98%" },
              { label: "Client Growth", value: "3.5x" }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-border text-center shadow-sm">
                 <p className="text-muted-foreground text-sm uppercase font-bold mb-2">{stat.label}</p>
                 <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
