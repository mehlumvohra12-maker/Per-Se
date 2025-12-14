import React from 'react';
import { Instagram, MapPin, Phone, Clock, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gray border-t border-brand-gold/20 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-brand-gold">per se</h2>
            <p className="text-brand-cream/60 text-sm leading-relaxed max-w-xs">
              A French Laundry experience in New York City. <br/>
              Refined French culinary technique meets American hospitality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-brand-cream/60 hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-brand-cream/60 hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-brand-cream/60 hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="uppercase text-xs tracking-widest text-brand-gold">Location</h3>
            <div className="flex items-start gap-3 text-brand-cream/80 text-sm font-light">
              <MapPin size={18} className="mt-1 shrink-0 text-brand-gold" />
              <span>
                10 Columbus Circle, 4th Floor<br />
                New York, NY 10019<br />
                USA
              </span>
            </div>
            <div className="flex items-center gap-3 text-brand-cream/80 text-sm font-light">
              <Phone size={18} className="text-brand-gold" />
              <span>+1 212-823-9335</span>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="uppercase text-xs tracking-widest text-brand-gold">Hours</h3>
            <div className="flex items-start gap-3 text-brand-cream/80 text-sm font-light">
              <Clock size={18} className="mt-1 shrink-0 text-brand-gold" />
              <div>
                <p>Dinner Daily</p>
                <p>4:30 PM – 9:00 PM</p>
                <p className="mt-2 text-xs text-brand-cream/50">Reservations Required</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="uppercase text-xs tracking-widest text-brand-gold">Quick Links</h3>
            <ul className="space-y-3 text-sm font-light text-brand-cream/80">
              <li><Link to="/menu" className="hover:text-brand-gold transition-colors">Tasting Menus</Link></li>
              <li><Link to="/team" className="hover:text-brand-gold transition-colors">Our Team</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Private Dining</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Gift Cards</Link></li>
              <li><a href="https://thomaskeller.com" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors">Thomas Keller Group</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-cream/40 font-light">
          <p>&copy; {new Date().getFullYear()} Thomas Keller Restaurant Group. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-cream">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream">Terms of Service</a>
            <a href="#" className="hover:text-brand-cream">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};