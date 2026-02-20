import React, { useState } from 'react';
import { VIDEOS } from './constants';
import { Play } from 'lucide-react';
import FadeIn from '../Animations/FadeIn';

const VideoSection: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState(VIDEOS[0]);

  return (
    <section id="videos" className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">Videos</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Player */}
          <FadeIn className="lg:col-span-8" delay={0.2}>
            <div className="relative aspect-video w-full bg-black rounded-sm overflow-hidden shadow-lg border border-gray-200">
                <iframe 
                    src={`${activeVideo.embedUrl}?autoplay=0`}
                    title={activeVideo.title}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
            </div>
            <h3 className="mt-4 text-xl font-serif font-bold text-slate-900 leading-tight">{activeVideo.title}</h3>
          </FadeIn>

          {/* Playlist */}
          <FadeIn className="lg:col-span-4 flex flex-col gap-4 h-[500px] overflow-y-auto pr-2" delay={0.4} direction="left">
            {VIDEOS.map((video) => (
              <div 
                key={video.id} 
                onClick={() => setActiveVideo(video)}
                className={`flex gap-3 group cursor-pointer p-2 rounded-sm transition-colors ${activeVideo.id === video.id ? 'bg-red-50 border-l-2 border-gc-red' : 'hover:bg-slate-50'}`}
              >
                <div className="relative w-28 aspect-video bg-black flex-shrink-0 overflow-hidden rounded-sm">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover opacity-90" 
                    loading="lazy"
                    width="112"
                    height="63"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-6 h-6 rounded-full bg-black/60 flex items-center justify-center group-hover:bg-gc-red/80 transition-colors">
                        <Play size={10} className="fill-white text-white ml-0.5" />
                     </div>
                  </div>
                </div>
                <div>
                  <h4 className={`text-xs font-bold leading-snug mb-1 line-clamp-3 ${activeVideo.id === video.id ? 'text-gc-red' : 'text-slate-800 group-hover:text-gc-red'}`}>
                    {video.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-medium bg-gray-100 px-1.5 py-0.5 rounded-sm">{video.duration}</span>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;