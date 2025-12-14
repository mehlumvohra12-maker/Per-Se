import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6 pb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-6xl text-center mb-16"
        >
          Reservations & Inquiries
        </motion.h1>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h3 className="uppercase text-xs tracking-widest text-brand-gold mb-6">Reservation Policy</h3>
              <p className="text-brand-cream/70 font-light leading-relaxed mb-4">
                Reservations are required and can be made up to one month in advance. 
                We release tables daily at 10:00 AM EST. A credit card is required to secure your booking.
              </p>
              <p className="text-brand-cream/70 font-light leading-relaxed">
                <span className="text-white font-medium">Dress Code:</span> Jacket required. No jeans, sneakers, or shorts. Ties are optional but encouraged.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-gold">
                  <MapPin size={20} />
                  <span className="uppercase text-xs tracking-widest">Address</span>
                </div>
                <p className="text-brand-cream/80 font-light pl-8">
                  The Shops at Columbus Circle<br />
                  10 Columbus Circle, 4th Floor<br />
                  New York, NY 10019
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-gold">
                  <Phone size={20} />
                  <span className="uppercase text-xs tracking-widest">Phone</span>
                </div>
                <p className="text-brand-cream/80 font-light pl-8">
                  +1 212-823-9335<br />
                  <span className="text-xs text-brand-cream/40">Mon-Sun 10am - 6pm EST</span>
                </p>
              </div>

               <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-gold">
                  <Clock size={20} />
                  <span className="uppercase text-xs tracking-widest">Hours</span>
                </div>
                <p className="text-brand-cream/80 font-light pl-8">
                  Dinner Daily<br />
                  4:30 PM – 9:00 PM
                </p>
              </div>

               <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-gold">
                  <Mail size={20} />
                  <span className="uppercase text-xs tracking-widest">Email</span>
                </div>
                <p className="text-brand-cream/80 font-light pl-8">
                  reservations@perseny.com<br />
                  private.dining@perseny.com
                </p>
              </div>
            </div>

            {/* Simulated Map */}
            <div className="w-full h-64 bg-brand-gray/50 rounded-sm relative overflow-hidden border border-white/10 group">
               <img src="https://picsum.photos/seed/mapcolumbuscircle/800/400" alt="Map Location" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-brand-dark/80 px-4 py-2 text-xs uppercase tracking-widest border border-brand-gold">
                    View on Google Maps
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-brand-gray p-8 md:p-12 border border-brand-gold/20"
          >
             {formStatus === 'success' ? (
               <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                 <div className="w-16 h-16 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 </div>
                 <h3 className="font-serif text-3xl">Inquiry Received</h3>
                 <p className="text-brand-cream/60 font-light">Thank you. Our guest relations team will contact you shortly.</p>
                 <button onClick={() => setFormStatus('idle')} className="text-xs uppercase tracking-widest text-brand-gold underline mt-4">Send another</button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl mb-8">Request Information</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-brand-cream/60">First Name</label>
                    <input required type="text" className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-brand-cream/60">Last Name</label>
                    <input required type="text" className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-cream/60">Email Address</label>
                  <input required type="email" className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-cream/60">Phone Number</label>
                  <input type="tel" className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-cream/60">Interest</label>
                  <select className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors appearance-none">
                    <option>General Dining Inquiry</option>
                    <option>Private Event (10+ Guests)</option>
                    <option>Press Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-cream/60">Message</label>
                  <textarea rows={4} className="w-full bg-brand-dark border border-white/10 p-3 text-brand-cream focus:border-brand-gold focus:outline-none transition-colors"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-brand-gold text-brand-dark py-4 uppercase text-xs tracking-widest font-medium hover:bg-white transition-colors duration-300 disabled:opacity-50"
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Send Request'}
                </button>
               </form>
             )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;