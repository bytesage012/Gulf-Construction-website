import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gc-red via-white to-gc-red opacity-80"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold tracking-tight">
              GULF<span className="text-gc-red">CONSTRUCTION</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              The undisputed leading trade journal for the building and construction industries of Saudi Arabia and the Gulf states. Delivering authoritative news for over 40 years.
            </p>
            <div className="flex gap-4">
               <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gc-red transition-colors"><Facebook size={18} /></a>
               <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gc-red transition-colors"><Twitter size={18} /></a>
               <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gc-red transition-colors"><Linkedin size={18} /></a>
               <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gc-red transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 border-l-2 border-gc-red pl-3">Sections</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">News & Analysis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features & Reports</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tenders & Projects</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Events Diary</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Videos</a></li>
            </ul>
          </div>

          {/* Special Interest */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 border-l-2 border-gc-red pl-3">Focus</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Saudi Vision 2030</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Green Construction</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Digital Twins & BIM</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Heavy Machinery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Interiors & Fit-out</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 border-l-2 border-gc-red pl-3">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Advertise with us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Media Information 2026</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscribe</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">
            © 2026 Gulf Construction. All Rights Reserved. Part of Al Hilal Group.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors group"
          >
            BACK TO TOP <span className="p-2 bg-slate-800 rounded-full group-hover:bg-gc-red group-hover:text-white transition-colors"><ArrowUp size={14} /></span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;