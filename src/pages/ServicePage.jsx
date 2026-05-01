import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import LeadGenSection from '@/components/LeadGenSection';

const ServicePage = () => {
  const { serviceId } = useParams();

  const services = {
    'instagram-growth': {
      title: 'Instagram Growth',
      description: 'Cultivate a loyal community. We blend organic engagement strategies with algorithmic mastery.',
      features: [
        'Profile Optimization',
        'Narrative Content Strategy',
        'Hashtag & Keyword Mapping',
        'Community Management',
        'Growth Analytics'
      ],
      color: 'from-pink-500 to-rose-500'
    },
    'meta-ads': {
      title: 'Meta Ads',
      description: 'Stop guessing, start scaling. Proprietary ad frameworks utilizing behavioral data.',
      features: [
        'Advanced Pixel Tracking',
        'A/B Creative Testing',
        'Retargeting Funnels',
        'Lookalike Audience Building',
        'ROAS-Focused Management'
      ],
      color: 'from-blue-500 to-indigo-500'
    },
    'local-seo': {
      title: 'Local SEO (GMB)',
      description: 'Dominate your neighborhood. Optimize your local footprint to be the first choice.',
      features: [
        'GMB Optimization',
        'Local Citation Building',
        'Review Management',
        'Local Keyword Strategy',
        'Monthly Reporting'
      ],
      color: 'from-orange-500 to-amber-500'
    },
    'content-strategy': {
      title: 'Content Strategy',
      description: 'Narratives that sell. Data-backed content plans that align with your business goals.',
      features: [
        'Competitor Analysis',
        'Content Pillars Definition',
        'Video/Carousel Planning',
        'Copywriting & Narrative',
        'Distribution Strategy'
      ],
      color: 'from-emerald-500 to-teal-500'
    }
  };

  const service = services[serviceId] || services['instagram-growth'];

  return (
    <div className="pt-24 bg-background text-foreground min-h-screen">
      <div className="container mx-auto px-4 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12">
           <ArrowLeft size={20} /> Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
           >
             <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-8`}>
                {/* Icon mapping would go here */}
             </div>
             <h1 className="text-4xl md:text-6xl font-bold mb-6">{service.title}</h1>
             <p className="text-xl text-muted-foreground leading-relaxed mb-8">
               {service.description}
             </p>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="bg-white p-8 md:p-12 rounded-3xl border border-border shadow-md"
           >
             <h3 className="text-2xl font-bold mb-8">What's Included</h3>
             <ul className="space-y-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex gap-4 items-center">
                     <CheckCircle2 className="text-primary" size={24} />
                     <span className="text-lg text-muted-foreground">{feature}</span>
                  </li>
                ))}
             </ul>
           </motion.div>
        </div>
      </div>
      
      <LeadGenSection />
    </div>
  );
};

export default ServicePage;
