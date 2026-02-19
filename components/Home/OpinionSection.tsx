import React from 'react';
import { OPINIONS } from './constants';
import { Quote } from 'lucide-react';

const OpinionSection: React.FC = () => {
  return (
    <section id="opinion" className="py-16 bg-slate-50 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-serif font-bold text-center text-slate-900 mb-12">Expert Opinion</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {OPINIONS.map((op) => (
            <div key={op.id} className="flex gap-6 items-start bg-white p-6 shadow-sm border border-gray-100 rounded-sm">
               <div className="flex-shrink-0 relative">
                 <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-100">
                    <img src={op.authorImage} alt={op.author} className="w-full h-full object-cover" />
                 </div>
                 <div className="absolute -bottom-1 -right-1 bg-gc-red text-white p-1.5 rounded-full border-2 border-white">
                    <Quote size={12} />
                 </div>
               </div>
               <div>
                  <h4 className="text-lg font-serif font-bold text-slate-900 mb-2 hover:text-gc-red cursor-pointer transition-colors">
                    {op.title}
                  </h4>
                  <p className="text-slate-500 italic text-sm mb-3 font-serif">"{op.quote}"</p>
                  <div className="flex flex-col">
                     <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">{op.author}</span>
                     <span className="text-xs text-gc-red">{op.role}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpinionSection;