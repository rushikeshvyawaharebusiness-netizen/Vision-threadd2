import React from 'react';
import { Helmet } from 'react-helmet';

const Terms = () => {
  return (
    <div className="pt-24 pb-16 bg-white min-h-screen">
      <Helmet>
        <title>Terms and Conditions - Vision Thread</title>
        <meta name="description" content="Terms and Conditions for Vision Thread Digital Marketing Agency." />
      </Helmet>
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms and Conditions</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">1. Agreement to Terms</h2>
          <p className="text-slate-600 mb-4">
            These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and Vision Thread ("we," "us" or "our"), concerning your access to and use of our website and services.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">2. Intellectual Property Rights</h2>
          <p className="text-slate-600 mb-4">
            Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the “Content”) and the trademarks, service marks, and logos contained therein (the “Marks”) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">3. User Representations</h2>
          <p className="text-slate-600 mb-4">
            By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">4. Services and Payment</h2>
          <p className="text-slate-600 mb-4">
            We accept various forms of payment. You agree to provide current, complete, and accurate purchase and account information for all purchases made via the Site. You further agree to promptly update account and payment information, including email address, payment method, and payment card expiration date, so that we can complete your transactions and contact you as needed.
          </p>

          <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">5. Contact Us</h2>
          <p className="text-slate-600 mb-4">
            In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
          </p>
          <p className="text-slate-600 font-medium">
            Vision Thread<br />
            Pokar Sagar Row House No. 01, In Front Of Lilavati Hospital,<br />
            Behind Reliance Petrol Pump, Meri - Mhasrul, Dindori Road,<br />
            Nashik - 422004<br />
            Email: connectwithvisionthread@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
