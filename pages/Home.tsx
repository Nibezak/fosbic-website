import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section - Full Screen, Atmospheric */}
      <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-fosbic-black">
        <div 
          className="absolute inset-0 z-0 opacity-40 bg-cover bg-center transition-transform duration-[20s] hover:scale-105"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop")' }} 
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-fosbic-black via-transparent to-black/40" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-20 w-full mt-20">
          <div className="max-w-4xl">
            <p className="text-white/70 text-sm uppercase tracking-[0.3em] mb-6 animate-pulse">
              International Brokerage Platform
            </p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-none mb-12 tracking-tight">
              Global <br />
              <span className="text-fosbic-bronze italic pr-4">Commerce</span>
              Redefined.
            </h1>
            
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
               <Link 
                to="/contact" 
                className="group flex items-center gap-4 text-white hover:text-fosbic-bronze transition-all duration-300"
              >
                <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:border-fosbic-bronze group-hover:bg-fosbic-bronze group-hover:text-white transition-all">
                  <ArrowRight size={16} />
                </div>
                <span className="text-sm uppercase tracking-widest">Start Trading</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Editorial Section */}
      <section className="py-32 bg-fosbic-light">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
            <div className="lg:w-1/3">
              <h2 className="text-sm uppercase tracking-widest text-fosbic-grey mb-4">Who We Are</h2>
              <div className="h-px w-20 bg-fosbic-black mb-8"></div>
              <p className="text-3xl md:text-4xl font-serif leading-tight text-fosbic-black">
                FOSBIC is the bridge between resource-rich origins and global market demand.
              </p>
            </div>
            <div className="lg:w-2/3 flex flex-col justify-between">
              <p className="text-fosbic-grey text-lg font-light leading-relaxed mb-12 max-w-2xl">
                We are not just a brokerage; we are architects of trade. In a world of complex logistics and volatile markets, we provide the stability, transparency, and connection necessary for legitimate business to flourish. From energy sectors to agricultural staples, we ensure the deal gets done.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-gray-200">
                <div>
                   <h3 className="text-5xl font-serif text-fosbic-bronze mb-2">10+</h3>
                   <p className="text-xs uppercase tracking-widest text-fosbic-black">Years Experience</p>
                </div>
                <div>
                   <h3 className="text-5xl font-serif text-fosbic-bronze mb-2">4</h3>
                   <p className="text-xs uppercase tracking-widest text-fosbic-black">Key Continents</p>
                </div>
                <div>
                   <h3 className="text-5xl font-serif text-fosbic-bronze mb-2">100%</h3>
                   <p className="text-xs uppercase tracking-widest text-fosbic-black">Verified Partners</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List - Minimal */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
           <div className="mb-20 flex justify-between items-end">
              <h2 className="text-5xl font-serif text-fosbic-black">Our Expertise</h2>
              <Link to="/services" className="hidden md:block text-sm uppercase tracking-widest border-b border-black pb-1 hover:text-fosbic-bronze hover:border-fosbic-bronze transition-colors">View All Services</Link>
           </div>

           <div className="flex flex-col">
              {[
                { title: 'Commodities Brokerage', desc: 'Intermediary services ensuring fair market value.' },
                { title: 'Logistics Coordination', desc: 'End-to-end shipping and freight management.' },
                { title: 'Trade Consulting', desc: 'Expert advice on regulations and market trends.' },
                { title: 'Due Diligence', desc: 'Comprehensive partner vetting and risk mitigation.' }
              ].map((item, i) => (
                <div key={i} className="group border-t border-gray-200 py-12 flex flex-col md:flex-row justify-between items-start md:items-center hover:bg-gray-50 transition-colors duration-500 cursor-pointer">
                   <h3 className="text-3xl font-serif text-fosbic-dark group-hover:translate-x-4 transition-transform duration-500">{item.title}</h3>
                   <div className="flex items-center gap-8 mt-4 md:mt-0 group-hover:-translate-x-4 transition-transform duration-500">
                      <p className="text-fosbic-grey font-light">{item.desc}</p>
                      <ArrowRight className="text-fosbic-bronze opacity-0 group-hover:opacity-100 transition-opacity" />
                   </div>
                </div>
              ))}
              <div className="border-t border-gray-200"></div>
           </div>
        </div>
      </section>

      {/* Image & Text Section */}
      <section className="bg-fosbic-black text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="relative h-full min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
              alt="Global Shipping" 
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="p-12 md:p-24 flex flex-col justify-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Seamless <br/>Connectivity</h2>
            <p className="text-gray-400 font-light leading-relaxed mb-12 max-w-md">
              Whether you are a buyer seeking reliable supply chains or a seller looking to expand into new territories, our network provides the security you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/buyers" className="px-8 py-4 border border-white/20 hover:bg-white hover:text-black transition-all text-center uppercase tracking-widest text-xs">
                For Buyers
              </Link>
              <Link to="/sellers" className="px-8 py-4 bg-fosbic-bronze text-white hover:bg-white hover:text-black transition-all text-center uppercase tracking-widest text-xs">
                For Sellers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Commodities Ticker/Grid */}
      <section className="py-32 bg-fosbic-light overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 mb-16 text-center">
          <h2 className="text-3xl font-serif italic text-fosbic-black">Premium Commodities</h2>
        </div>
        <div className="flex overflow-hidden relative">
          <div className="flex animate-marquee space-x-12 px-4 w-max">
             {/* Duplicate items for infinite scroll effect (concept) - simplifying for now */}
             {['Crude Oil', 'Gold Bullion', 'Copper Cathodes', 'Coffee Beans', 'Refined Sugar', 'Natural Gas', 'Iron Ore', 'Wheat'].map((item, i) => (
               <span key={i} className="text-6xl md:text-8xl font-serif text-gray-200 font-bold uppercase whitespace-nowrap hover:text-fosbic-bronze transition-colors duration-500 cursor-default">
                 {item}
               </span>
             ))}
          </div>
        </div>
        <div className="text-center mt-16">
          <Link to="/commodities" className="inline-block border-b border-fosbic-black pb-1 text-sm uppercase tracking-widest hover:text-fosbic-bronze hover:border-fosbic-bronze transition-all">
            View Market Catalog
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;