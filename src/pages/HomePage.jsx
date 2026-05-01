import React from 'react';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import LeadGenSection from '@/components/LeadGenSection';
import BlogSection from '@/components/BlogSection';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Portfolio />
      <LeadGenSection />
      <Services />
      <BlogSection />
    </>
  );
};

export default HomePage;
