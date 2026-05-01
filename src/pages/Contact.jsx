import React from 'react';
import LeadGenSection from '@/components/LeadGenSection';

const Contact = () => {
  return (
    <div className="pt-20">
      <div className="bg-[#F5F5F8] py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Ready to transform your digital presence? Fill out the form below and let's start a conversation about your growth.
        </p>
      </div>
      <LeadGenSection />
    </div>
  );
};

export default Contact;
