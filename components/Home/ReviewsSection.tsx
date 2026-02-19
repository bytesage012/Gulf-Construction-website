import React from 'react';
import { REVIEWS_DATA } from './constants';
import { ArrowRight, BookOpen } from 'lucide-react';

const ReviewsSection: React.FC = () => {
  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">REVIEWS</h2>
          <div className="h-px bg-gray-200 flex-1 ml-6"></div>
        </div>

        <div className="relative">
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x">
            {REVIEWS_DATA.map((review, index) => (
              <div key={index} className="min-w-[160px] md:min-w-[200px] snap-start">
                <div className="group relative aspect-[3/4] bg-slate-100 rounded-sm overflow-hidden mb-3 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                  {/* Using the standard cover image for all as specific cover images weren't provided in the list, or we could alternate */}
                  <img 
                    src="https://img.tradearabia.com//source/GC/coverImage/2026/GC_cover_20260201092742.jpg" 
                    alt={review.label} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <a 
                    href={review.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                  >
                    <span className="bg-gc-red text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm flex items-center gap-2">
                      <BookOpen size={14} /> Read PDF
                    </span>
                  </a>
                </div>
                <h3 className="text-center text-xs font-bold text-slate-700 uppercase tracking-wide">{review.label.replace('.pdf', '')}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;