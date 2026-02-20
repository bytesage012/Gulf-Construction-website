import React from 'react';
import { TRADE_NEWS } from './constants';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import FadeIn from '../Animations/FadeIn';
import StaggerContainer, { StaggerItem } from '../Animations/StaggerContainer';

const LatestNews: React.FC = () => {
  return (
    <section id="news" className="py-16 bg-slate-50 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main News Feed */}
          <div className="lg:col-span-8">
            <FadeIn direction="up">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">GC TRADE News</h2>
                <div className="h-px bg-gray-200 flex-1 ml-6"></div>
              </div>
            </FadeIn>

            <StaggerContainer className="grid grid-cols-1 gap-8">
              {TRADE_NEWS.map((news) => (
                <StaggerItem key={news.id} className="group bg-white p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 items-start hover:shadow-md transition-shadow hover:border-gc-red/30">
                  <div className="w-full md:w-48 aspect-square bg-gray-100 overflow-hidden rounded-sm flex-shrink-0">
                    <img 
                      src={news.imageUrl} 
                      alt={news.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      width="200"
                      height="200"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider group-hover:text-gc-red transition-colors">
                        {news.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-slate-900 mb-2 leading-snug group-hover:text-gc-red transition-colors cursor-pointer">
                      {news.title}
                    </h3>
                    <div className="flex items-center text-xs text-gc-red mb-3 font-bold">
                        {news.date}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                      {news.excerpt}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="mt-10 text-center">
              <button className="px-8 py-3 bg-white border border-slate-300 text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-gc-red hover:text-white hover:border-gc-red transition-colors">
                Load more stories
              </button>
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

export default LatestNews;