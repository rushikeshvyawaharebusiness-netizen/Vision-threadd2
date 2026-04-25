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
          
          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">1. Introduction</h2>
          <p className="text-slate-600 mb-4">
            Welcome to Vision Thread ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our digital marketing services.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">2. Information We Collect</h2>
          <p className="text-slate-600 mb-4">
            We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us.
          </p>
          <ul className="list-disc pl-6 text-slate-600 mb-4 space-y-2">
            <li>Names</li>
            <li>Phone numbers</li>
            <li>Email addresses</li>
            <li>Billing addresses</li>
            <li>Debit/credit card numbers (processed securely via third-party payment processors)</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">3. How We Use Your Information</h2>
          <p className="text-slate-600 mb-4">
            We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
          </p>
          <ul className="list-disc pl-6 text-slate-600 mb-4 space-y-2">
            <li>To facilitate account creation and logon process.</li>
            <li>To post testimonials.</li>
            <li>To request feedback.</li>
            <li>To send you marketing and promotional communications.</li>
            <li>To deliver and facilitate delivery of services to the user.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">4. Sharing Your Information</h2>
          <p className="text-slate-600 mb-4">
            We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">5. Contact Us</h2>
          <p className="text-slate-600 mb-4">
            If you have questions or comments about this policy, you may email us at connectwithvisionthread@gmail.com or by post to:
          </p>
          <p className="text-slate-600 font-medium">
            Vision Thread<br />
            Pokar Sagar Row House No. 01, In Front Of Lilavati Hospital,<br />
            Behind Reliance Petrol Pump, Meri - Mhasrul, Dindori Road,<br />
            Nashik - 422004
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;