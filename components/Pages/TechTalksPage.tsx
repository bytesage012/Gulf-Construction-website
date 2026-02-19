import React, { useState } from 'react';
import { TECH_TALKS_ARTICLES } from './constants';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';

const TechTalksPage: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(12);
  const visibleArticles = TECH_TALKS_ARTICLES.slice(0, visibleCount);
  const hasMore = visibleCount < TECH_TALKS_ARTICLES.length;

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 12, TECH_TALKS_ARTICLES.length));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            Tech Talks
          </h1>
          <div className="text-sm text-slate-500">
             Technical Articles & Innovations
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {visibleArticles.map((article) => (
                <article key={article.id} className="group bg-white flex flex-col h-full border border-gray-100 shadow-sm hover:shadow-md transition-all hover:border-gc-red/30 rounded-sm overflow-hidden">
                    <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                        <img 
                            src={article.imageUrl} 
                            alt={article.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-0 left-0 bg-gc-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                           {article.category}
                        </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-base font-serif font-bold text-slate-900 mb-2 leading-tight group-hover:text-gc-red transition-colors">
                            {article.title}
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-4 flex-1">
                            {article.excerpt}
                        </p>
                        <button className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1 group/btn self-start">
                            Read Article <span className="text-gc-red group-hover/btn:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>
                </article>
              ))}
            </div>

            {hasMore && (
                <div className="mt-12 text-center">
                    <button 
                        onClick={loadMore}
                        className="px-8 py-3 bg-white border border-slate-300 text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-gc-red hover:text-white hover:border-gc-red transition-colors"
                    >
                        Load more articles
                    </button>
                </div>
            )}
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

export default TechTalksPage;