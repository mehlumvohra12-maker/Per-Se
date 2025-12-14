import React from 'react';
import { motion } from 'framer-motion';

const teamMembers = [
  {
    name: "Thomas Keller",
    role: "Chef / Proprietor",
    image: "https://picsum.photos/seed/thomaskeller/400/500",
    bio: "Renowned for his culinary skills and exceptionally high standards, Thomas Keller is the first and only American-born chef to hold multiple three-star ratings from the Michelin Guide."
  },
  {
    name: "Chad Palagi",
    role: "Chef de Cuisine",
    image: "https://picsum.photos/seed/chadpalagi/400/500",
    bio: "Leading the kitchen since his appointment, Chad interprets Chef Keller’s philosophy with daily creativity and precision, ensuring every service meets the restaurant’s exacting standards."
  },
  {
    name: "Elaine Smyth",
    role: "Pastry Chef",
    image: "https://picsum.photos/seed/elainesmyth/400/500",
    bio: "Overseeing the pastry department, Elaine brings artistry and innovation to the final courses of the menu, blending classic techniques with modern sensibilities."
  },
  {
    name: "Michel Couvreux",
    role: "Beverage Director",
    image: "https://picsum.photos/seed/michelcouvreux/400/500",
    bio: "A master of pairings and sourcing, Michel has curated one of the most respected wine lists in the world, earning the Grand Award year after year."
  }
];

const Team: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      <div className="container mx-auto px-6 mb-20">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="text-center max-w-3xl mx-auto"
        >
          <h1 className="font-serif text-5xl md:text-6xl mb-6">The Team</h1>
          <p className="text-brand-cream/60 font-light text-lg">
            Per Se is defined by the dedicated individuals who strive for excellence every single day. 
            From the kitchen to the dining room, our team shares a singular vision of hospitality.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="overflow-hidden mb-6 relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                />
                <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/10 transition-all duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl text-white mb-1">{member.name}</h3>
              <p className="text-brand-gold text-xs uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-brand-cream/50 font-light text-sm leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Quote Section */}
      <section className="py-20 bg-brand-gray/50 mt-10">
          <div className="container mx-auto px-6 text-center">
              <p className="font-serif text-3xl md:text-4xl italic text-brand-cream/80 max-w-4xl mx-auto leading-normal">
                  "Food should be fun. It is not about life and death. It is about ingredients and memory and feelings."
              </p>
              <p className="mt-6 text-brand-gold uppercase text-xs tracking-widest">— Thomas Keller</p>
          </div>
      </section>
    </div>
  );
};

export default Team;