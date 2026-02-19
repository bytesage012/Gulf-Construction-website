import React from 'react';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import { Mail, CheckCircle } from 'lucide-react';

const NewsletterPage: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            Newsletter Subscription
          </h1>
          <div className="text-sm text-slate-500">
             Daily & Weekly Updates
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 border border-gray-200 rounded-sm shadow-sm">
                
                {/* Intro */}
                <div className="flex items-start gap-6 mb-8 border-b border-gray-100 pb-8">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail size={32} className="text-gc-red" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Stay Ahead of the Market</h2>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                            Join over 45,000 industry professionals who receive our curated news, analysis, and tender alerts directly in their inbox.
                        </p>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                <CheckCircle size={14} className="text-green-600" /> Daily News Headlines
                            </li>
                            <li className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                <CheckCircle size={14} className="text-green-600" /> Weekly Project Updates
                            </li>
                            <li className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                <CheckCircle size={14} className="text-green-600" /> Exclusive Interviews & Features
                            </li>
                        </ul>
                    </div>
                </div>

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

                    <div className="pt-4">
                        <button type="submit" className="w-full md:w-auto px-10 py-4 bg-gc-red text-white font-bold uppercase tracking-widest hover:bg-slate-900 transition-colors rounded-sm">
                            Subscribe Now
                        </button>
                    </div>
                    
                    <p className="text-[10px] text-slate-400 mt-4">
                        By subscribing, you agree to our Terms of Service and Privacy Policy. You can unsubscribe at any time.
                    </p>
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

export default NewsletterPage;