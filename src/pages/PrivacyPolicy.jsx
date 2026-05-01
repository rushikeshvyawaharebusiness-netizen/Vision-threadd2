import React from 'react';
import { Helmet } from 'react-helmet';

const PrivacyPolicy = () => {
  return (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <Helmet>
        <title>Privacy Policy - Vision Thread</title>
        <meta name="description" content="Privacy Policy for Vision Thread Digital Marketing Agency." />
      </Helmet>
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
          <p className="text-slate-600 mb-6">
            At Vision Thread, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Vision Thread and how we use it.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Information We Collect</h2>
          <p className="text-slate-600 mb-4">
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you for customer service and marketing</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contact Us</h2>
          <p className="text-slate-600">
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at connectwithvisionthread@gmail.com.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
