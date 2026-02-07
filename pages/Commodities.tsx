import React from 'react';
import PageHeader from '../components/PageHeader';

const Commodities: React.FC = () => {
  const products = [
    {
      category: "Energy",
      items: [
        { name: "Crude Oil (BLCO)", img: "https://images.unsplash.com/photo-1629814249584-bd4d53cf0e7d?q=80&w=2071&auto=format&fit=crop" },
        { name: "Diesel (EN590)", img: "https://ocdn.eu/pulscms-transforms/1/XWwk9kpTURBXy8wMDFkODI5ZGViN2NiYjgyZWU0NDFjNjJlNmVmZjBjNi5qcGeSlQMAAM0Cnc0BeJMFzQMWzQGu3gACoTAGoTEA" },
        { name: "Jet Fuel (Jet A1)", img: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=2070&auto=format&fit=crop" }
      ]
    },
    {
      category: "Agriculture",
      items: [
        { name: "Premium Coffee", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=2070&auto=format&fit=crop" },
        { name: "Refined Sugar", img: "https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fit,w_730,h_548/k%2FDesign%2F2024%2F10-2024%2FK-Types-of-Sugar_Lead" },
        { name: "Grains & Wheat", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=2009&auto=format&fit=crop" }
      ]
    },
    {
      category: "Metals",
      items: [
        { name: "Gold Bullion", img: "https://sellgoldsydney.com/wp-content/uploads/2023/02/How-to-Sell-Gold-Bullion-in-Australia-1200x900.jpg" },
        { name: "Copper Cathodes", img: "https://www.montriam.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdwfhxn1b3%2Fimage%2Fupload%2Fv1677076780%2Fcopper_cathode_f78ddaf17b.jpg&w=3840&q=75" }
      ]
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader 
        title="Commodities" 
        subtitle="Sourcing the world's most vital resources with uncompromising quality." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="space-y-32">
          {products.map((cat, idx) => (
            <div key={idx}>
              <div className="flex items-center gap-4 mb-12">
                 <h2 className="text-4xl font-serif text-fosbic-black">{cat.category}</h2>
                 <div className="h-px bg-gray-200 flex-grow"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.items.map((item, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    </div>
                    <div className="flex justify-between items-center border-t border-gray-200 pt-4 group-hover:border-fosbic-black transition-colors duration-500">
                       <h3 className="text-lg font-serif text-fosbic-black">{item.name}</h3>
                       <span className="text-xs uppercase tracking-widest text-fosbic-bronze opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">Inquire</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Commodities;