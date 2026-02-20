import React from 'react';
import { BookOpen, Facebook, Twitter, Linkedin, Youtube, Download } from 'lucide-react';
import { MOST_READ, REVIEW_ISSUES } from './constants';
import FadeIn from '../Animations/FadeIn';

const DigitalEditionSidebar: React.FC = () => {
  return (
    <div className="space-y-8 lg:sticky lg:top-24">
        {/* Digital Edition Widget */}
        <FadeIn className="bg-white border border-gray-200 p-0 rounded-sm shadow-sm border-t-4 border-t-gc-red overflow-hidden group" delay={0.1}>
            <div className="p-5 border-b border-gray-100">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900">
                    Digital Edition
                </h3>
            </div>
            <div className="p-5 bg-slate-50 flex justify-center">
                <div className="relative w-3/4 shadow-xl rotate-1 group-hover:rotate-0 transition-transform duration-500 ease-out origin-bottom">
                    <img 
                        src="https://img.tradearabia.com//source/GC/coverImage/2026/GC_cover_20260201092742.jpg" 
                        alt="Digital Edition Cover" 
                        className="w-full h-auto rounded-sm border border-gray-200"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent rounded-sm pointer-events-none"></div>
                </div>
            </div>
            <div className="p-5">
                <a href="/ePaperInteractive" className="block w-full py-3 bg-slate-900 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-gc-red transition-colors flex items-center justify-center gap-2 rounded-sm">
                    <BookOpen size={16} /> Read Flipbook
                </a>
            </div>
        </FadeIn>

        {/* Reviews / Archives Widget - Improved Visuals */}
        <FadeIn className="bg-white border border-gray-200 p-5 rounded-sm shadow-sm border-t-4 border-t-slate-800" delay={0.2}>
             <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-gray-100 pb-3 mb-4 flex items-center justify-between">
                <span>PDF Archives</span>
                <Download size={14} className="text-slate-400"/>
            </h3>
            <div className="flex flex-wrap gap-2">
                {REVIEW_ISSUES.map((issue) => (
                    <a 
                        key={issue.label} 
                        href={issue.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-slate-600 text-[10px] font-bold hover:bg-gc-red hover:text-white hover:border-gc-red transition-all uppercase rounded-sm"
                    >
                        {issue.label}
                    </a>
                ))}
            </div>
            <a href="/Archives" className="block mt-4 text-center text-xs font-bold text-gc-red hover:underline">View All Archives</a>
        </FadeIn>

        {/* Most Read Widget - Improved Typography */}
        <FadeIn className="bg-white border border-gray-200 p-5 rounded-sm shadow-sm" delay={0.3}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-gray-100 pb-3 mb-4">
                Trending Now
            </h3>
            <div className="space-y-5">
                {MOST_READ.map((item, idx) => (
                    <article key={item.id} className="flex gap-4 group cursor-pointer">
                        <div className="w-16 h-16 bg-gray-100 flex-shrink-0 overflow-hidden relative rounded-sm">
                             <span className="absolute top-0 left-0 bg-gc-red text-white text-[9px] font-bold w-5 h-5 flex items-center justify-center z-10 shadow-sm">{idx + 1}</span>
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="flex flex-col justify-center">
                            <h4 className="text-xs font-bold text-slate-800 leading-relaxed group-hover:text-gc-red transition-colors line-clamp-3 font-serif">
                                {item.title}
                            </h4>
                        </div>
                    </article>
                ))}
            </div>
        </FadeIn>

        {/* Social Widget - Grid Layout */}
        <FadeIn className="bg-white border border-gray-200 p-5 rounded-sm shadow-sm" delay={0.4}>
             <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-gray-100 pb-3 mb-4">
                Follow Us
            </h3>
            <div className="grid grid-cols-2 gap-3">
                <a href="https://www.facebook.com/GulfConstructionOnline" className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-100 text-slate-600 hover:bg-[#3b5998] hover:text-white hover:border-[#3b5998] transition-all rounded-sm group">
                    <Facebook size={20} className="mb-1 text-[#3b5998] group-hover:text-white transition-colors" />
                    <span className="text-[10px] font-bold uppercase">Facebook</span>
                </a>
                <a href="https://twitter.com/gulf_const" className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-100 text-slate-600 hover:bg-black hover:text-white hover:border-black transition-all rounded-sm group">
                    <Twitter size={20} className="mb-1 text-black group-hover:text-white transition-colors" />
                    <span className="text-[10px] font-bold uppercase">X / Twitter</span>
                </a>
                 <a href="https://www.linkedin.com/showcase/gulf-construction-magazine" className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-100 text-slate-600 hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all rounded-sm group">
                    <Linkedin size={20} className="mb-1 text-[#0077b5] group-hover:text-white transition-colors" />
                    <span className="text-[10px] font-bold uppercase">LinkedIn</span>
                </a>
                <a href="https://www.youtube.com/channel/UCbZv4-uRnZvdRgRsRjBl2RQ" className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-100 text-slate-600 hover:bg-[#ff0000] hover:text-white hover:border-[#ff0000] transition-all rounded-sm group">
                    <Youtube size={20} className="mb-1 text-[#ff0000] group-hover:text-white transition-colors" />
                    <span className="text-[10px] font-bold uppercase">YouTube</span>
                </a>
            </div>
        </FadeIn>
    </div>
  );
};

export default DigitalEditionSidebar;