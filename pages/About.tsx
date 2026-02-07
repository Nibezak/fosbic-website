import React from 'react';
import PageHeader from '../components/PageHeader';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Our Essence" 
        subtitle="We facilitate trade through integrity, ensuring every handshake counts." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        {/* Main Content Block */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-start">
          <div className="md:w-1/2">
             <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                  alt="Corporate headquarters" 
                  className="object-cover w-full h-full"
                />
             </div>
          </div>
          <div className="md:w-1/2 pt-12">
            <h3 className="text-sm uppercase tracking-widest text-fosbic-bronze mb-6">Since Inception</h3>
            <h2 className="text-3xl font-serif text-fosbic-black mb-8">Eliminating opacity in global markets.</h2>
            <p className="text-fosbic-grey font-light leading-relaxed mb-6">
              FOSBIC International Commodities began with a simple yet powerful vision: to eliminate the friction in global trade. In an industry often plagued by opacity and inefficiency, we established a firm rooted in transparency, integrity, and operational excellence.
            </p>
            <p className="text-fosbic-grey font-light leading-relaxed mb-12">
              Headquartered in Nairobi with a global network of partners, we act as the vital link between resource-rich regions and high-demand markets. Our team comprises experts in logistics, international law, and commodities trading, ensuring that every transaction is handled with the utmost professionalism.
            </p>

            <div className="grid grid-cols-1 gap-8">
              {[
                { title: 'Mission', text: 'To facilitate seamless global trade by providing a secure, transparent platform.' },
                { title: 'Vision', text: 'To be the world\'s most trusted partner in international commodities brokerage.' },
                { title: 'Values', text: 'Integrity in every deal. Transparency in communication. Excellence in execution.' }
              ].map((item, i) => (
                <div key={i} className="border-l border-fosbic-black pl-6">
                  <h4 className="font-serif text-xl text-fosbic-black mb-2">{item.title}</h4>
                  <p className="text-sm text-fosbic-grey">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;