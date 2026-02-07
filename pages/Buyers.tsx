import React from 'react';
import PageHeader from '../components/PageHeader';
import { ArrowRight } from 'lucide-react';

const Buyers: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHeader 
        title="For Buyers" 
        subtitle="Secure, verified procurement for global enterprises." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2">
            <p className="text-xl md:text-2xl font-serif leading-relaxed text-fosbic-black mb-8">
              Sourcing commodities in the international market requires trust, verification, and speed. We act as your firewall against fraud and inefficiency.
            </p>
            <p className="text-fosbic-grey font-light leading-relaxed mb-12">
              FOSBIC provides buyers with access to verified sellers and producers, ensuring that the product specifications meet your exact requirements. We facilitate the entire process from LOI to the final lifting of the product.
            </p>
          </div>
          <div className="md:w-1/2 bg-fosbic-light p-12">
             <h3 className="text-sm uppercase tracking-widest text-fosbic-black mb-8">Prerequisites</h3>
             <ul className="space-y-6">
                {[
                  "Formal Letter of Intent (LOI)",
                  "Proof of Funds (POF) / BCL",
                  "Compliance (KYC) Verification",
                  "Target Price & Delivery Terms"
                ].map((item, i) => (
                  <li key={i} className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <span className="font-serif text-lg text-fosbic-dark">{item}</span>
                    <span className="text-xs font-mono text-fosbic-bronze">0{i+1}</span>
                  </li>
                ))}
             </ul>
             <div className="mt-12">
               <a href="mailto:fosbiccompany@gmail.com" className="inline-flex items-center gap-2 text-fosbic-black hover:text-fosbic-bronze transition-colors border-b border-fosbic-black pb-1 uppercase tracking-widest text-xs">
                 Submit Inquiry <ArrowRight size={14} />
               </a>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buyers;