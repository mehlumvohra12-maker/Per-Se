import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, Award, Wine } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
           <img
            src="https://picsum.photos/seed/persehero/1920/1080"
            alt="Per Se Dining Room"
            className="w-full h-full object-cover transform scale-105 animate-[kenburns_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-brand-dark via-transparent to-black/30"></div>
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="space-y-6 max-w-4xl"
          >
            <h2 className="uppercase text-xs md:text-sm tracking-[0.3em] text-brand-gold">
              Thomas Keller Restaurant Group
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight text-white drop-shadow-xl">
              Culinary Artistry <br />
              <span className="italic font-light">Over Central Park</span>
            </h1>
            <p className="font-light text-lg md:text-xl text-brand-cream/90 max-w-2xl mx-auto mt-6">
              Where seasonal mastery meets unforgettable hospitality.
            </p>
            
            <div className="pt-10 flex flex-col md:flex-row gap-6 justify-center">
              <Link to="/contact" className="px-10 py-4 bg-brand-gold text-brand-dark font-medium tracking-widest hover:bg-white transition-colors duration-300 uppercase text-xs">
                Reservations
              </Link>
              <Link to="/menu" className="px-10 py-4 border border-white/30 backdrop-blur-sm text-white font-medium tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300 uppercase text-xs">
                View Menus
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-0 w-full flex justify-center animate-bounce">
          <div className="w-[1px] h-16 bg-white/20"></div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 bg-brand-dark relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-8"
            >
              <h3 className="uppercase text-xs tracking-widest text-brand-gold">Our Philosophy</h3>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                A New York Interpretation <br/> of The French Laundry
              </h2>
              <div className="w-16 h-[1px] bg-brand-gold"></div>
              <p className="text-brand-cream/70 font-light leading-loose text-lg">
                Per Se represents Chef Thomas Keller's vision of bringing his distinct style of French culinary precision to New York City. Opened in 2004, the restaurant is an urban sanctuary that mirrors the standards of The French Laundry, yet remains distinctly metropolitan.
              </p>
              <p className="text-brand-cream/70 font-light leading-loose text-lg">
                Designed by Adam D. Tihany, the space offers a serene environment where cuisine, service, and atmosphere converge to create memorable, once-in-a-lifetime meals.
              </p>
              <Link to="/experience" className="inline-flex items-center gap-2 text-brand-gold uppercase text-xs tracking-widest hover:gap-4 transition-all">
                Discover The Experience <ChevronRight size={14} />
              </Link>
            </motion.div>
            
            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="relative"
            >
              <div className="absolute -inset-4 border border-brand-gold/20 z-0"></div>
              <img 
                src="https://picsum.photos/seed/kellercooking/800/1000" 
                alt="Chef Plating" 
                className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 bg-brand-gray">
        <div className="container mx-auto px-6">
           <motion.div 
            initial="hidden"
            whileInView="visible"
            variants={fadeInUp}
            className="text-center mb-20 space-y-4"
          >
             <h2 className="font-serif text-4xl md:text-5xl">Excellence in Every Detail</h2>
             <p className="text-brand-cream/60 font-light max-w-2xl mx-auto">
               We strive for perfection daily, sourcing the finest ingredients and maintaining the highest standards of hospitality.
             </p>
           </motion.div>

           <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: <Star size={32} />, 
                  title: "Michelin Stars", 
                  desc: "Three stars awarded continuously since 2006, representing exceptional cuisine worth a special journey." 
                },
                { 
                  icon: <Wine size={32} />, 
                  title: "Grand Award", 
                  desc: "Wine Spectator Grand Award recipient since 2013, featuring a cellar of over 2,000 unique selections." 
                },
                { 
                  icon: <Award size={32} />, 
                  title: "Relais & Châteaux", 
                  desc: "Proud member of an association that champions the richness and diversity of the world's cuisine." 
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2, duration: 0.6 }}
                  className="bg-brand-dark p-10 border border-white/5 hover:border-brand-gold/30 transition-all duration-300 group text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-gray text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-dark transition-colors duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-serif text-2xl mb-4 text-white">{item.title}</h3>
                  <p className="text-brand-cream/60 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Signature Dish Preview */}
      <section className="py-0 relative">
        <div className="grid md:grid-cols-2 h-[80vh]">
          <div className="order-2 md:order-1 relative overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/oystersandpearls/1000/1000" 
              alt="Oysters and Pearls" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          <div className="order-1 md:order-2 bg-brand-cream text-brand-dark flex flex-col justify-center px-12 md:px-24 py-16">
            <h3 className="uppercase text-xs tracking-widest text-brand-gold mb-4">Signature Dish</h3>
            <h2 className="font-serif text-5xl mb-6">Oysters and Pearls</h2>
            <p className="font-light text-lg leading-relaxed text-brand-gray/80 mb-8">
              "Sabayon" of Pearl Tapioca with Island Creek Oysters and White Sturgeon Caviar.
            </p>
            <p className="font-light text-brand-gray/80 mb-10">
              A staple of the Thomas Keller repertoire, this dish exemplifies the balance of texture and luxury that defines our tasting menus.
            </p>
            <Link to="/menu" className="self-start px-8 py-3 border border-brand-dark text-brand-dark uppercase text-xs tracking-widest hover:bg-brand-dark hover:text-white transition-colors duration-300">
              View Daily Menus
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;