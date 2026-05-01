import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, TrendingUp, Users, Target } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const LeadGenSection = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    brandName: '',
    mobile: '',
    email: '',
    service: 'Lead Generation',
    budget: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Construct mailto link
    const subject = `New Lead Inquiry from ${formData.brandName}`;
    const body = `
Name: ${formData.firstName} ${formData.lastName}
Brand: ${formData.brandName}
Mobile: ${formData.mobile}
Email: ${formData.email}
Service Required: ${formData.service}
Budget: ${formData.budget}
    `;

    const mailtoLink = `mailto:connectwithvisionthread@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success UI
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast({
        title: "Opening Email Client...",
        description: "Please hit 'Send' in your email application to complete the request."
      });
    }, 1000);
  };

  if (submitted) {
    return (
      <section className="py-24 bg-[#F3F8F8] text-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md mx-auto bg-white p-12 rounded-3xl border border-border shadow-md"
          >
            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Request Initiated!</h3>
            <p className="text-muted-foreground mb-8">
              We've opened your default email client. Please send the email to <strong>connectwithvisionthread@gmail.com</strong> to finalize your request. We'll be in touch soon!
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-primary hover:text-secondary font-medium underline"
            >
              Submit another request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-[#F3F8F8] relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase">Growth Engine</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Lead Generation & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Brand Acceleration
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We don't just post content; we build ecosystems. From high-converting lead funnels to dominant Instagram branding, we engineer growth that impacts your bottom line.
            </p>

            <div className="space-y-6 mb-8">
              {[
                { icon: TrendingUp, title: "Precision Lead Gen", desc: "Targeted campaigns that bring high-intent customers." },
                { icon: Users, title: "Community Growth", desc: "Organic strategies to turn followers into fans." },
                { icon: Target, title: "Brand Authority", desc: "Positioning your business as the market leader." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-8 shadow-2xl shadow-primary/10 border border-border"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Start Your Growth Journey</h3>
            <p className="text-slate-500 text-sm mb-8">Fill out the details below. Direct submission to our strategy team.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">First Name</label>
                  <input 
                    required 
                    name="firstName"
                    type="text" 
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder="John" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">Last Name</label>
                  <input 
                    required 
                    name="lastName"
                    type="text" 
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder="Doe" 
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 uppercase">Brand Name</label>
                <input 
                  required 
                  name="brandName"
                  type="text" 
                  value={formData.brandName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                  placeholder="Vision Thread Inc." 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">Mobile Number</label>
                  <input 
                    required 
                    name="mobile"
                    type="tel" 
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder="+91 000 000 0000" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">Email</label>
                  <input 
                    required 
                    name="email"
                    type="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">Service Required</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option>Lead Generation</option>
                    <option>Instagram Growth</option>
                    <option>Meta Ads</option>
                    <option>Local SEO (GMB)</option>
                    <option>Content Strategy</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 uppercase">Budget</label>
                  <input 
                    name="budget"
                    type="text" 
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                    placeholder="Enter your budget" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary hover:bg-secondary text-primary-foreground font-bold text-lg py-4 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
              >
                {loading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>Send Request</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadGenSection;
