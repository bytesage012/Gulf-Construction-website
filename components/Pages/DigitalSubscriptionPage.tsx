import React from 'react';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import { Tablet, Download, Archive, Search } from 'lucide-react';

const DigitalSubscriptionPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            Digital Edition Subscription
          </h1>
          <div className="text-sm text-slate-500">
             Access the magazine anytime, anywhere
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 border border-gray-200 rounded-sm shadow-sm mb-8">
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start border-b border-gray-100 pb-8 mb-8">
                    {/* Magazine Cover Preview */}
                    <div className="w-48 flex-shrink-0 shadow-xl rotate-1 md:rotate-0 transform transition-transform hover:scale-105 duration-300">
                        <img 
                            src="https://img.tradearabia.com//source/GC/coverImage/2026/GC_cover_20260201092742.jpg" 
                            alt="Gulf Construction Digital Edition" 
                            className="w-full h-auto rounded-sm"
                        />
                    </div>
                    
                    {/* Benefits */}
                    <div className="flex-1">
                        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Go Paperless with the Digital Edition</h2>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                            Experience Gulf Construction in a rich, interactive digital format. Read the exact same content as the print edition, enhanced with direct links, searchable text, and a user-friendly interface compatible with all devices.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-full text-gc-red"><Tablet size={18} /></div>
                                <span className="text-xs font-bold text-slate-800">Compatible with all devices</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-full text-gc-red"><Download size={18} /></div>
                                <span className="text-xs font-bold text-slate-800">Download for offline reading</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-full text-gc-red"><Archive size={18} /></div>
                                <span className="text-xs font-bold text-slate-800">Access to back issues</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-slate-100 rounded-full text-gc-red"><Search size={18} /></div>
                                <span className="text-xs font-bold text-slate-800">Fully searchable content</span>
                            </div>
                        </div>
                    </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide mb-6">Register for Free Access</h3>

                {/* Form */}
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">First Name <span className="text-red-500">*</span></label>
                            <input type="text" className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors" placeholder="Enter your first name" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Last Name <span className="text-red-500">*</span></label>
                            <input type="text" className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors" placeholder="Enter your last name" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address <span className="text-red-500">*</span></label>
                        <input type="email" className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors" placeholder="name@company.com" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Company Name</label>
                            <input type="text" className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors" placeholder="Your organization" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Job Title</label>
                            <input type="text" className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors" placeholder="Your role" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Country</label>
                        <select className="w-full border border-gray-300 p-3 text-sm focus:border-gc-red focus:outline-none rounded-sm bg-gray-50 focus:bg-white transition-colors">
                            <option>Select Country</option>
                            <option>Saudi Arabia</option>
                            <option>United Arab Emirates</option>
                            <option>Bahrain</option>
                            <option>Kuwait</option>
                            <option>Oman</option>
                            <option>Qatar</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                        <button type="submit" className="w-full md:w-auto px-10 py-4 bg-gc-red text-white font-bold uppercase tracking-widest hover:bg-slate-900 transition-colors rounded-sm">
                            Register & Access
                        </button>
                    </div>
                </form>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <DigitalEditionSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DigitalSubscriptionPage;