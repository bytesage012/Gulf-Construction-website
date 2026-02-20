import React from 'react';
import { FEATURED_ARTICLES } from './constants';
import FadeIn from '../Animations/FadeIn';
import StaggerContainer, { StaggerItem } from '../Animations/StaggerContainer';

const FeaturedSection: React.FC = () => {
  return (
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b-2 border-gc-red pb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">February Special Features</h2>
          </div>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {FEATURED_ARTICLES.map((feature) => (
            <StaggerItem key={feature.id} className="group flex flex-col h-full cursor-pointer">
              <div className="relative overflow-hidden aspect-[16/10] w-full mb-4 rounded-sm">
                <img 
                  src={feature.imageUrl} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width="400"
                  height="250"
                />
                <div className="absolute top-0 left-0">
                  <span className="bg-gc-red text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {feature.category}
                  </span>
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-serif font-bold text-slate-900 mb-3 group-hover:text-gc-red transition-colors leading-tight">
                  {feature.title}
                </h3>
                <div className="flex items-center text-xs text-slate-400 mb-3 font-medium">
                   <span className="uppercase tracking-widest">{feature.date}</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {feature.excerpt}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default FeaturedSection;