import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const data = [
  { name: 'France', value: 45 },
  { name: 'California', value: 30 },
  { name: 'Italy', value: 15 },
  { name: 'Rest of World', value: 10 },
];

const COLORS = ['#c5a059', '#3e3e3e', '#666666', '#999999'];

const Menu: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      {/* Header */}
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6"
        >
          Daily Tasting Menus
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-brand-cream/60 font-light max-w-2xl mx-auto text-lg"
        >
          Our menus change daily, reflecting the finest seasonal ingredients available. We offer two distinct nine-course tasting menus: the Chef's Tasting Menu and a Tasting of Vegetables. No single ingredient is repeated throughout the meal.
        </motion.p>
      </div>

      {/* Menu Content */}
      <div className="container mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Chef's Tasting Menu */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-brand-gray/30 p-8 md:p-12 border border-white/5"
          >
            <div className="text-center mb-10">
              <span className="uppercase text-brand-gold tracking-widest text-xs">Nine Courses</span>
              <h2 className="font-serif text-3xl mt-2">Chef's Tasting Menu</h2>
              <div className="w-12 h-[1px] bg-white/20 mx-auto mt-4"></div>
            </div>

            <ul className="space-y-8">
              {[
                { title: "Oysters and Pearls", desc: "Sabayon of Pearl Tapioca with Island Creek Oysters and White Sturgeon Caviar" },
                { title: "Garden Salad", desc: "Hawaiian Hearts of Peach Palm, Haas Avocado, Navel Orange and Compressed Cucumber" },
                { title: "Sautéed Fillet of Atlantic Halibut", desc: "Creamed Arrowleaf Spinach, Sweet Carrots and Bonito Flakes" },
                { title: "Pan Roasted Scallop", desc: "Morel Mushrooms, Asparagus and Sauce Vin Jaune" },
                { title: "Herb Roasted Scottish Langoustine", desc: "Braised Artichokes, Picholine Olives and Barigoule Emulsion" },
                { title: "Charcoal Grilled Miyazaki Wagyu", desc: "Pommes Purée, Caramelized Shallots and Sauce Bordelaise" },
                { title: "Gouère", desc: "Aged Comté Cheese and Black Winter Truffle" },
                { title: "Assortment of Desserts", desc: "Fruit, Ice Cream, Chocolate and Mignardises" }
              ].map((item, idx) => (
                <li key={idx} className="flex flex-col items-center text-center group">
                  <h3 className="font-serif text-xl group-hover:text-brand-gold transition-colors duration-300">{item.title}</h3>
                  <p className="text-brand-cream/50 text-sm font-light mt-1 max-w-md">{item.desc}</p>
                </li>
              ))}
            </ul>
             <div className="mt-12 text-center">
              <p className="text-brand-gold text-lg font-serif italic">$395 per person</p>
              <p className="text-xs text-brand-cream/40 mt-2">Service included</p>
            </div>
          </motion.div>

          {/* Vegetable Tasting Menu */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-brand-gray/30 p-8 md:p-12 border border-white/5"
          >
            <div className="text-center mb-10">
              <span className="uppercase text-brand-gold tracking-widest text-xs">Nine Courses</span>
              <h2 className="font-serif text-3xl mt-2">Vegetable Tasting Menu</h2>
              <div className="w-12 h-[1px] bg-white/20 mx-auto mt-4"></div>
            </div>

            <ul className="space-y-8">
              {[
                { title: "Citrus Marinated Beets", desc: "Horseradish Mousse, Dill and Rye Bread Crumble" },
                { title: "Salad of French Laundry Garden Tomatoes", desc: "Basil Pesto, Pine Nuts and Aged Balsamic" },
                { title: "Roasted Cauliflower Steak", desc: "Curry Emulsion, Golden Raisins and Toasted Almonds" },
                { title: "Sweet Corn Agnolotti", desc: "Black Summer Truffles and Brown Butter" },
                { title: "Wild Mushroom Risotto", desc: "Acquerello Rice, Parmesan Foam and Fine Herbs" },
                { title: "Eggplant Parmesan", desc: "San Marzano Tomato Sauce and Fresh Mozzarella" },
                { title: "Artisanal Cheese Selection", desc: "Seasonal Accompaniments and Housemade Crackers" },
                { title: "Seasonal Fruit Sorbet", desc: "Exotic Fruits and Mint" },
                 { title: "Mignardises", desc: "Selection of House Made Chocolates and Confections" }
              ].map((item, idx) => (
                <li key={idx} className="flex flex-col items-center text-center group">
                  <h3 className="font-serif text-xl group-hover:text-brand-gold transition-colors duration-300">{item.title}</h3>
                  <p className="text-brand-cream/50 text-sm font-light mt-1 max-w-md">{item.desc}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 text-center">
              <p className="text-brand-gold text-lg font-serif italic">$355 per person</p>
              <p className="text-xs text-brand-cream/40 mt-2">Service included</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wine Program Section with Chart */}
      <section className="bg-brand-gray py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="uppercase text-xs tracking-widest text-brand-gold">The Cellar</h3>
              <h2 className="font-serif text-4xl mb-4">A World-Class Wine Program</h2>
              <p className="text-brand-cream/70 font-light leading-relaxed">
                Under the direction of Head Sommelier Michel Couvreux, our wine list features over 2,000 bottles, focusing on rare vintages and small producers from the world's finest regions.
              </p>
              <p className="text-brand-cream/70 font-light leading-relaxed">
                Awarded the Wine Spectator Grand Award since 2013, our collection is curated to perfectly complement the daily changing menu.
              </p>
            </div>
            
            <div className="h-[300px] w-full bg-brand-dark/50 rounded-lg p-6 flex flex-col items-center justify-center border border-white/5">
                <h4 className="text-center font-serif text-xl mb-4 text-brand-cream/80">Wine Collection by Region</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#0f0f0f', border: '1px solid #333', color: '#fff' }}
                      itemStyle={{ color: '#c5a059' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex gap-4 text-xs text-brand-cream/60 mt-4 flex-wrap justify-center">
                   {data.map((d, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                        <span>{d.name}</span>
                      </div>
                   ))}
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;