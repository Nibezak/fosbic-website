import React from 'react';
import PageHeader from '../components/PageHeader';

const Compliance: React.FC = () => {
  return (
    <div className="bg-fosbic-light min-h-screen">
      <PageHeader 
        title="Compliance" 
        subtitle="Uncompromising adherence to international standards." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="max-w-3xl">
           <div className="space-y-16">
              <section>
                 <h2 className="text-2xl font-serif text-fosbic-black mb-4">Ethical Trade</h2>
                 <p className="text-fosbic-grey font-light leading-relaxed">
                   International commodities trading is subject to strict regulations. FOSBIC is committed to full compliance with all local and international laws, including Anti-Money Laundering (AML) and Counter-Terrorism Financing (CTF) regulations.
                 </p>
              </section>
              
              <div className="h-px bg-gray-200 w-full"></div>

              <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div>
                    <h3 className="text-sm uppercase tracking-widest text-fosbic-black mb-3">KYC Protocols</h3>
                    <p className="text-sm text-fosbic-grey font-light leading-relaxed">
                      Mandatory submission of Client Information Sheets (CIS), Certificate of Incorporation, and passport copies for all signatories. Zero tolerance policy for non-compliance.
                    </p>
                 </div>
                 <div>
                    <h3 className="text-sm uppercase tracking-widest text-fosbic-black mb-3">Conflict-Free</h3>
                    <p className="text-sm text-fosbic-grey font-light leading-relaxed">
                      Rigorous provenance documentation for metals and minerals to ensure trade activities do not fund armed conflict or human rights abuses.
                    </p>
                 </div>
              </section>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Compliance;