import React from 'react';
import PageHeader from '../components/PageHeader';

const Network: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Global Footprint" 
        subtitle="Strategic presence in key commodity hubs." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        {/* Abstract Map Representation */}
        <div className="w-full h-[400px] bg-fosbic-black relative mb-16 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
            <p className="text-white font-serif text-2xl tracking-widest z-10">CONNECTING CONTINENTS</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold font-serif text-fosbic-black mb-2">East Africa</h3>
                <p className="text-sm text-fosbic-grey font-light">Regional HQ. Focus on Agricultural Exports and Precious Metals.</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold font-serif text-fosbic-black mb-2">Middle East</h3>
                <p className="text-sm text-fosbic-grey font-light">Dubai Partnerships. Oil & Gas Trade Finance Hub.</p>
            </div>
            <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold font-serif text-fosbic-black mb-2">Europe</h3>
                <p className="text-sm text-fosbic-grey font-light">Rotterdam & London. Logistics and Distribution.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Network;