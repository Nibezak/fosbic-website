import React from 'react';
import PageHeader from '../components/PageHeader';

const Process: React.FC = () => {
  const steps = [
    { num: "01", title: "Introduction", desc: "Buyer submits LOI or Seller submits FCO." },
    { num: "02", title: "Vetting", desc: "FOSBIC performs comprehensive due diligence (KYC/AML)." },
    { num: "03", title: "Agreement", desc: "NCNDA signed. Contract terms negotiated." },
    { num: "04", title: "Banking", desc: "Financial instruments (LC/SBLC/DLC) issued." },
    { num: "05", title: "Logistics", desc: "Shipment arrangement and POP verification." },
    { num: "06", title: "Closing", desc: "SGS inspection and release of payment." }
  ];

  return (
    <div className="bg-fosbic-light min-h-screen">
      <PageHeader 
        title="Protocol" 
        subtitle="Standard operating procedures adhering to ICC rules." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {steps.map((step, i) => (
             <div key={i} className="bg-white p-10 border-t-2 border-transparent hover:border-fosbic-bronze transition-all duration-500 group">
                <span className="text-4xl font-serif text-gray-200 group-hover:text-fosbic-black transition-colors">{step.num}</span>
                <h3 className="text-xl font-serif text-fosbic-black mt-4 mb-2">{step.title}</h3>
                <p className="text-sm text-fosbic-grey font-light leading-relaxed">{step.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Process;