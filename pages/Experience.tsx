import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <div className="bg-brand-dark min-h-screen">
      {/* Header Image */}
      <div className="h-[70vh] relative overflow-hidden">
        <img 
          src="https://picsum.photos/seed/restaurantinterior/1920/1080" 
          alt="Per Se Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-serif text-6xl md:text-7xl text-white drop-shadow-xl"
          >
            The Experience
          </motion.h1>
        </div>
      </div>

      <section className="py-24 container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="space-y-6"
          >
            <h3 className="uppercase text-xs tracking-widest text-brand-gold">Atmosphere</h3>
            <h2 className="font-serif text-4xl leading-tight">Serenity in the City</h2>
            <p className="text-brand-cream/70 font-light leading-relaxed text-lg">
              The dining room features a terraced layout, ensuring that every table enjoys a commanding view of Central Park and the Manhattan skyline. 
            </p>
             <p className="text-brand-cream/70 font-light leading-relaxed text-lg">
              Designed by Adam D. Tihany, the interior combines wood, marble, and muted tones to create a stage where the food is the protagonist. The iconic blue door, modeled after the one at The French Laundry, welcomes guests into a world of refined luxury.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/tabledetail/400/600" alt="Table Setting" className="rounded-sm opacity-80 hover:opacity-100 transition-opacity duration-500" />
            <img src="https://picsum.photos/seed/viewpark/400/600" alt="View" className="rounded-sm mt-12 opacity-80 hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>
      </section>

      {/* Private Dining */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6">
           <div className="text-center max-w-3xl mx-auto mb-16">
             <h2 className="font-serif text-4xl mb-4">Private Dining</h2>
             <p className="text-brand-cream/60 font-light">
               Intimate spaces for special celebrations, corporate gatherings, and exclusive culinary journeys.
             </p>
           </div>
           
           <div className="grid md:grid-cols-2 gap-8">
              <div className="relative group overflow-hidden h-[400px]">
                 <img src="https://picsum.photos/seed/privatediningwest/800/600" alt="West Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="font-serif text-3xl mb-2">West Room</h3>
                      <p className="text-sm uppercase tracking-widest">Up to 60 Guests</p>
                    </div>
                 </div>
              </div>
              <div className="relative group overflow-hidden h-[400px]">
                 <img src="https://picsum.photos/seed/privatediningeast/800/600" alt="East Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="font-serif text-3xl mb-2">East Room</h3>
                      <p className="text-sm uppercase tracking-widest">Up to 10 Guests</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;