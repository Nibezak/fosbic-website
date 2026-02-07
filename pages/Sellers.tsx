import React from 'react';
import PageHeader from '../components/PageHeader';

const Sellers: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHeader 
        title="For Sellers" 
        subtitle="Access qualified markets and legitimate purchasers." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-serif text-fosbic-black mb-6">The FOSBIC Standard</h2>
          <p className="text-fosbic-grey font-light leading-relaxed mb-12 text-lg">
            We filter out the noise of the market, bringing you only legitimate, financially capable purchasers ready to transact. To maintain the integrity of our platform, all sellers must undergo a rigorous vetting process.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="border border-gray-200 p-8 hover:border-fosbic-bronze transition-colors duration-500">
               <h3 className="font-serif text-xl mb-4">Documentation Required</h3>
               <ul className="space-y-2 text-sm text-fosbic-grey font-light">
                 <li>— Full Corporate Offer (FCO)</li>
                 <li>— Proof of Product (POP)</li>
                 <li>— Company Registration</li>
                 <li>— Authorization to Sell</li>
               </ul>
            </div>
            <div className="border border-gray-200 p-8 hover:border-fosbic-bronze transition-colors duration-500">
               <h3 className="font-serif text-xl mb-4">Partnership Benefits</h3>
               <ul className="space-y-2 text-sm text-fosbic-grey font-light">
                 <li>— Verified Buyers Only</li>
                 <li>— Professional Negotiation</li>
                 <li>— Secure Payment Structures</li>
                 <li>— Long-term Contracts</li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sellers;