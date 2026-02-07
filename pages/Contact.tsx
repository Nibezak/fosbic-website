import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<null | 'success' | 'error'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus(null), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-fosbic-light min-h-screen">
      <PageHeader 
        title="Contact" 
        subtitle="Initiate a conversation." 
      />
      
      <div className="container mx-auto px-6 md:px-12 pb-24">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          <div className="lg:w-1/3 space-y-12">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-4">Location</h3>
              <p className="text-xl font-serif text-fosbic-black">Nairobi, Kenya</p>
              <p className="text-fosbic-grey font-light">International Trade Center</p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-4">Direct Line</h3>
              <p className="text-xl font-serif text-fosbic-black">+254 070 646 4626</p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-widest text-fosbic-bronze mb-4">Digital</h3>
              <p className="text-xl font-serif text-fosbic-black">fosbiccompany@gmail.com</p>
            </div>
          </div>

          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="group">
                  <label className="block text-xs uppercase tracking-widest text-fosbic-grey mb-2 group-focus-within:text-fosbic-black transition-colors">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-300 py-4 focus:outline-none focus:border-fosbic-black transition-colors font-serif text-xl placeholder-gray-200"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="group">
                  <label className="block text-xs uppercase tracking-widest text-fosbic-grey mb-2 group-focus-within:text-fosbic-black transition-colors">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-300 py-4 focus:outline-none focus:border-fosbic-black transition-colors font-serif text-xl placeholder-gray-200"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-fosbic-grey mb-2 group-focus-within:text-fosbic-black transition-colors">Subject</label>
                <select 
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-gray-300 py-4 focus:outline-none focus:border-fosbic-black transition-colors font-serif text-xl text-fosbic-dark"
                >
                  <option value="">Select a topic...</option>
                  <option value="Buy Inquiry">Commodity Acquisition</option>
                  <option value="Sell Offer">Supplier Partnership</option>
                  <option value="Logistics">Logistics Inquiry</option>
                </select>
              </div>

              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-fosbic-grey mb-2 group-focus-within:text-fosbic-black transition-colors">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-gray-300 py-4 focus:outline-none focus:border-fosbic-black transition-colors font-serif text-xl placeholder-gray-200 resize-none"
                  placeholder="How can we assist you?"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="inline-flex items-center gap-4 bg-fosbic-black text-white px-10 py-5 text-xs uppercase tracking-widest hover:bg-fosbic-bronze transition-colors duration-300"
              >
                Send Request <Send size={14} />
              </button>

              {status === 'success' && (
                <div className="p-4 bg-gray-100 text-fosbic-black text-sm border-l-2 border-fosbic-bronze">
                  Inquiry received. We will respond within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;