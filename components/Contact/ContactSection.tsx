import React from 'react';
import { MapPin, Phone, Printer, Mail, Globe } from 'lucide-react';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';

const ContactSection: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 min-h-[80vh]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Contact Content */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
                Contact Us
              </h2>
              <div className="h-px bg-gray-200 flex-1 ml-6"></div>
            </div>

            {/* Head Office */}
            <div className="bg-white p-8 border border-gray-200 rounded-sm shadow-sm mb-10 border-t-4 border-t-slate-900">
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-3">
                <Globe className="text-gc-red" /> Head Office
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-slate-100 p-2 rounded-full">
                    <MapPin size={18} className="text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wide mb-1">Bahrain</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Al Hilal Publishing & Marketing Group<br />
                      PO Box 1100, Manama, Kingdom of Bahrain
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ml-0 md:ml-14">
                  <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-gc-red transition-colors group">
                    <Phone size={16} className="text-gray-400 group-hover:text-gc-red" />
                    <span>+973 1729 3131</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 hover:text-gc-red transition-colors group">
                    <Printer size={16} className="text-gray-400 group-hover:text-gc-red" />
                    <span>+973 1729 3400</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6 ml-0 md:ml-14 grid grid-cols-1 gap-4">
                  <a href="mailto:editor@gulfconstructiononline.com" className="flex items-center gap-3 text-sm group">
                    <span className="w-24 text-xs font-bold uppercase text-slate-400">Editorial:</span>
                    <span className="text-slate-700 font-medium group-hover:text-gc-red transition-colors">editor@gulfconstructiononline.com</span>
                  </a>
                  <a href="mailto:hilalad@tradearabia.net" className="flex items-center gap-3 text-sm group">
                    <span className="w-24 text-xs font-bold uppercase text-slate-400">Advertising:</span>
                    <span className="text-slate-700 font-medium group-hover:text-gc-red transition-colors">hilalad@tradearabia.net</span>
                  </a>
                  <a href="mailto:webmaster@tradearabia.net" className="flex items-center gap-3 text-sm group">
                    <span className="w-24 text-xs font-bold uppercase text-slate-400">Technical:</span>
                    <span className="text-slate-700 font-medium group-hover:text-gc-red transition-colors">webmaster@tradearabia.net</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Regional Offices */}
            <h3 className="text-lg font-serif font-bold text-slate-900 mb-6 border-b border-gray-200 pb-2">
              Regional Offices
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dubai */}
              <div className="bg-white p-6 border border-gray-100 rounded-sm hover:shadow-md transition-shadow hover:border-gc-red/30">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-3 border-l-2 border-gc-red pl-2">Dubai - UAE</h4>
                <p className="text-slate-500 text-xs mb-3">
                  Hilal Al Khaleej Advertising<br />
                  P.O Box 6387, Dubai - U.A.E
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Phone size={12} className="text-gc-red" />
                    <span>+971 55 419 3843</span>
                  </div>
                  <a href="mailto:hilalad@tradearabia.net" className="flex items-center gap-2 text-xs text-slate-600 hover:text-gc-red transition-colors">
                    <Mail size={12} className="text-gc-red" />
                    <span>hilalad@tradearabia.net</span>
                  </a>
                </div>
              </div>

              {/* Riyadh */}
              <div className="bg-white p-6 border border-gray-100 rounded-sm hover:shadow-md transition-shadow hover:border-gc-red/30">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-3 border-l-2 border-gc-red pl-2">Riyadh - Saudi Arabia</h4>
                <p className="text-slate-500 text-xs mb-3">
                  Al Hilal Group<br />
                  PO Box 221173, Riyadh 11311
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Phone size={12} className="text-gc-red" />
                    <span>+966 531020095</span>
                  </div>
                  <a href="mailto:hilalad@tradearabia.net" className="flex items-center gap-2 text-xs text-slate-600 hover:text-gc-red transition-colors">
                    <Mail size={12} className="text-gc-red" />
                    <span>hilalad@tradearabia.net</span>
                  </a>
                </div>
              </div>

              {/* Al Khobar */}
              <div className="bg-white p-6 border border-gray-100 rounded-sm hover:shadow-md transition-shadow hover:border-gc-red/30">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-3 border-l-2 border-gc-red pl-2">Al Khobar - Saudi Arabia</h4>
                <p className="text-slate-500 text-xs mb-3">
                  Al Hilal Group<br />
                  PO Box 31813, Al Khobar 31952
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Phone size={12} className="text-gc-red" />
                    <span>+966 531020095</span>
                  </div>
                  <a href="mailto:hilalad@tradearabia.net" className="flex items-center gap-2 text-xs text-slate-600 hover:text-gc-red transition-colors">
                    <Mail size={12} className="text-gc-red" />
                    <span>hilalad@tradearabia.net</span>
                  </a>
                </div>
              </div>

              {/* United Kingdom */}
              <div className="bg-white p-6 border border-gray-100 rounded-sm hover:shadow-md transition-shadow hover:border-gc-red/30">
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-3 border-l-2 border-gc-red pl-2">United Kingdom</h4>
                <p className="text-slate-500 text-xs mb-3">
                  Crescent Publishing Ltd<br />
                  Crescent Court, 102 Victor Road, Teddington, Middlesex TW11 8SS
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Phone size={12} className="text-gc-red" />
                    <span>+44 2089433630</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Printer size={12} className="text-gc-red" />
                    <span>+44 208 9433701</span>
                  </div>
                  <a href="mailto:post@crescentpublishing.co.uk" className="flex items-center gap-2 text-xs text-slate-600 hover:text-gc-red transition-colors">
                    <Mail size={12} className="text-gc-red" />
                    <span>post@crescentpublishing.co.uk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <DigitalEditionSidebar />
          </aside>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
