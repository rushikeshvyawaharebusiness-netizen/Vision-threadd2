import React from 'react';
import LeadGenSection from '@/components/LeadGenSection';

const Contact = () => {
  return (
    <div className="pt-20">
      <div className="bg-slate-950 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Ready to transform your digital presence? Fill out the form below and let's start a conversation about your growth.
        </p>
      </div>
      <LeadGenSection />
    </div>
  );
};

export default Contact;