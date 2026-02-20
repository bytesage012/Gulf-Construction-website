import React, { useRef } from 'react';
import { HERO_ARTICLES } from './constants';
import { Clock } from 'lucide-react';
import FadeIn from '../Animations/FadeIn';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection: React.FC = () => {
  const mainArticle = HERO_ARTICLES[0];
  const sideArticles = HERO_ARTICLES.slice(1, 5);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section className="pt-8 pb-12 bg-white border-b border-gray-100" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-1">
          
          {/* Main Hero Article */}
          <div className="lg:col-span-8 relative group cursor-pointer overflow-hidden bg-slate-900 min-h-[400px] lg:min-h-[500px]">
            <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
              <img 
                src={mainArticle.imageUrl.includes('gclogo') ? 'https://picsum.photos/seed/construction_hero/1200/800' : mainArticle.imageUrl} 
                alt={mainArticle.title} 
                className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
                loading="eager"
                fetchPriority="high"
                width="800"
                height="500"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none"></div>
            
            <div className="absolute bottom-0 left-0 p-8 w-full z-10 pointer-events-none">
              <span className="inline-block px-3 py-1 mb-3 text-[10px] font-bold tracking-widest text-white uppercase bg-gc-red shadow-sm">
                {mainArticle.category}
              </span>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-2 leading-tight drop-shadow-lg shadow-black">
                {mainArticle.title}
              </h2>
              <div className="flex items-center text-gray-300 text-xs uppercase tracking-wide gap-2 mt-4 font-medium drop-shadow-md">
                <Clock size={14} className="text-gc-red" />
                <span>{mainArticle.date}</span>
              </div>
            </div>
          </div>

          {/* Side Articles Grid */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
            {sideArticles.map((article, index) => (
              <FadeIn key={article.id} delay={0.2 + (index * 0.1)} direction="left" className="relative group cursor-pointer overflow-hidden bg-slate-800 h-48 lg:h-auto border-l-0 lg:border-l border-white">
                 <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
                   <img 
                      src={article.imageUrl} 
                      alt={article.title} 
                      className="w-full h-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-50"
                      loading="lazy"
                      width="400"
                      height="300"
                    />
                 </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 p-5 w-full z-10 pointer-events-none">
                    <span className="text-[9px] font-bold text-gc-red uppercase tracking-wider mb-1 block shadow-sm">
                        {article.category}
                    </span>
                    <h3 className="text-sm md:text-base font-serif font-bold text-white leading-snug line-clamp-2 drop-shadow-md group-hover:text-red-100 transition-colors">
                        {article.title}
                    </h3>
                    <span className="text-[10px] text-gray-300 mt-2 block font-medium drop-shadow-sm">{article.date}</span>
                  </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;