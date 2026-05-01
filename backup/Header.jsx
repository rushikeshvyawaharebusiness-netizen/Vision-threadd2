import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Send, Upload } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Careers = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Application Received",
        description: "Thanks for applying! If your profile matches our needs, we will contact you via email."
      });
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="pt-20 min-h-screen bg-slate-50">
       <section className="bg-slate-900 py-24 text-center">
         <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Join Our Team</h1>
         <p className="text-xl text-slate-400 max-w-2xl mx-auto">
           We are always looking for creative minds and data wizards.
         </p>
      </section>

      <section className="py-20 container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
               <Briefcase size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Job Application</h2>
              <p className="text-slate-500 text-sm">Applications are sent directly to connectwithvisionthread@gmail.com</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">First Name</label>
                <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Last Name</label>
                <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Smith" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <input required type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Phone</label>
                <input required type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+1 234 567 890" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Position Applying For</label>
              <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Social Media Manager</option>
                <option>Meta Ads Specialist</option>
                <option>Graphic Designer</option>
                <option>Content Writer</option>
                <option>Video Editor</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">LinkedIn Profile / Portfolio URL</label>
              <input type="url" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="https://" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Why do you want to join Vision Thread?</label>
              <textarea required rows={4} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Tell us about yourself..." />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? 'Sending...' : (
                <>
                  Submit Application <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Careers;