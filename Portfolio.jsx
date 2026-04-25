import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Target, MapPin, FileText, CheckCircle2, ArrowRight } from 'lucide-react';

const servicesData = {
  'instagram-growth': {
    title: 'Instagram Growth',
    icon: Instagram,
    heroImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80',
    description: 'Transform your Instagram presence into a revenue-generating asset. We don\'t just chase followers; we build communities that convert.',
    features: [
      'Strategic Content Planning & Calendar',
      'High-Fidelity Reels Production',
      'Community Management & Engagement',
      'Influencer Collaboration Strategy',
      'Profile Optimization for Search'
    ],
    benefits: [
      'Increase Brand Awareness',
      'Higher Engagement Rates',
      'Direct Sales via DMs'
    ]
  },
  'meta-ads': {
    title: 'Meta Ads Intelligence',
    icon: Target,
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80',
    description: 'Stop burning cash on ineffective ads. Our data-driven Meta (Facebook & Instagram) ad strategies target high-intent buyers with surgical precision.',
    features: [
      'Audience Segmentation & Retargeting',
      'A/B Testing Creatives & Copy',
      'Pixel & Conversion API Setup',
      'ROAS (Return on Ad Spend) Optimization',
      'Comprehensive Weekly Reporting'
    ],
    benefits: [
      'Lower Cost Per Acquisition',
      'Scalable Revenue Growth',
      'Predictable Lead Flow'
    ]
  },
  'local-seo': {
    title: 'Local SEO (GMB)',
    icon: MapPin,
    heroImage: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80',
    description: 'Dominate your neighborhood. We optimize your Google My Business profile to ensure you appear in the "Local Pack" whenever customers search for your services nearby.',
    features: [
      'GMB Profile Verification & Optimization',
      'Local Citation Building',
      'Review Generation & Management',
      'Local Keyword Research',
      'On-Page Local SEO Signals'
    ],
    benefits: [
      'Top 3 Map Ranking',
      'Increased Foot Traffic',
      'More Calls & Directions'
    ]
  },
  'content-strategy': {
    title: 'Content Strategy',
    icon: FileText,
    heroImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80',
    description: 'Content without strategy is just noise. We develop comprehensive content roadmaps that align with your business goals and speak directly to your ideal customer persona.',
    features: [
      'Brand Voice & Tone Development',
      'Competitor Content Analysis',
      'Multi-Channel Distribution Plan',
      'Blog & Article Writing',
      'Visual Identity Guidelines'
    ],
    benefits: [
      'Consistent Brand Message',
      'Thought Leadership Authority',
      'Long-term Organic Traffic'
    ]
  }
};

const ServicePage = () => {
  const { slug } = useParams();
  const service = servicesData[slug];

  if (!service) {
    return <div className="pt-32 text-center text-2xl font-bold text-white bg-slate-950 min-h-screen">Service Not Found</div>;
  }

  const Icon = service.icon;

  return (
    <div className="pt-20 bg-slate-950 min-h-screen">
       {/* Service Hero */}
       <div className="bg-slate-950 py-20 relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 z-0 opacity-20">
             <img src={service.heroImage} className="w-full h-full object-cover" alt={service.title} />
          </div>
          <div className="container mx-auto px-4 relative z-10">
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="max-w-3xl"
             >
                <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-300 px-4 py-2 rounded-full mb-6 border border-blue-500/20">
                  <Icon size={18} />
                  <span className="font-semibold">{service.title}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">{service.title}</h1>
                <p className="text-xl text-slate-300 leading-relaxed">{service.description}</p>
             </motion.div>
          </div>
       </div>

       <div className="py-24 bg-slate-950">
          <div className="container mx-auto px-4 lg:px-8">
             <div className="grid lg:grid-cols-2 gap-16 items-start">
                <div>
                   <h2 className="text-3xl font-bold text-white mb-8">What We Deliver</h2>
                   <div className="space-y-6">
                      {service.features.map((feature, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all duration-300"
                        >
                           <div className="mt-1">
                             <CheckCircle2 className="text-blue-500" size={24} />
                           </div>
                           <p className="text-lg text-slate-300 font-medium">{feature}</p>
                        </motion.div>
                      ))}
                   </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl shadow-black/20">
                   <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
                   <div className="space-y-4 mb-8">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                           <span className="text-slate-300">{benefit}</span>
                        </div>
                      ))}
                   </div>
                   
                   <div className="bg-slate-800 p-6 rounded-2xl shadow-lg text-center border border-slate-700/50">
                      <h4 className="text-lg font-bold text-white mb-2">Ready to Scale?</h4>
                      <p className="text-slate-400 text-sm mb-6">Get a custom strategy for {service.title} today.</p>
                      <Link 
                        to="/contact" 
                        className="inline-flex w-full items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                      >
                        Get In Touch <ArrowRight size={18} />
                      </Link>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default ServicePage;