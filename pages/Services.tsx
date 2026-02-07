import React from 'react';
import PageHeader from '../components/PageHeader';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: "01",
      title: "Commodities Brokerage",
      desc: "We act as the strategic intermediary between buyers and sellers, negotiating terms that benefit both parties and ensuring fair market value."
    },
    {
      id: "02",
      title: "Logistics Coordination",
      desc: "End-to-end logistics support, including shipping, freight forwarding coordination, and CIF/FOB delivery terms management."
    },
    {
      id: "03",
      title: "Contract Negotiation",
      desc: "Drafting and reviewing SPA (Sales and Purchase Agreements), LOI, and FCO documentation to ensure legal solidity."
    },
    {
      id: "04",
      title: "Market Expansion",
      desc: "Helping local producers reach international markets and assisting global buyers in sourcing efficiently from emerging economies."
    },
    {
      id: "05",
      title: "Due Diligence",
      desc: "Comprehensive vetting of all parties involved in a transaction to mitigate risk and prevent fraud in high-value trades."
    },
    {
      id: "06",
      title: "Trade Consulting",
      desc: "Expert advice on trade regulations, tariffs, import/export compliance, and market trends to optimize your trading strategy."
    }
  ];

  return (
    <div className="bg-fosbic-light min-h-screen">
      <PageHeader 
        title="Services" 
        subtitle="Comprehensive solutions tailored for the complexities of modern trade." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-12 hover:bg-gray-50 transition-colors group h-full flex flex-col justify-between min-h-[300px]">
              <div>
                <span className="text-xs font-mono text-fosbic-bronze mb-4 block">{service.id}</span>
                <h3 className="text-2xl font-serif text-fosbic-black mb-4">{service.title}</h3>
                <p className="text-fosbic-grey font-light text-sm leading-relaxed">{service.desc}</p>
              </div>
              <div className="mt-8">
                 <ArrowUpRight className="text-fosbic-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={20} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;