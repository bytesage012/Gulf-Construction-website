import React, { useState } from 'react';
import { ALL_VIDEOS } from './constants';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import { Play, X } from 'lucide-react';
import { VideoItem } from '../../types';

const VideosPage: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const visibleVideos = ALL_VIDEOS.slice(0, visibleCount);
  const hasMore = visibleCount < ALL_VIDEOS.length;

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 12, ALL_VIDEOS.length));
  };

  const openVideo = (video: VideoItem) => {
    setSelectedVideo(video);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            Videos
          </h1>
          <div className="text-sm text-slate-500">
             Showing {visibleVideos.length} of {ALL_VIDEOS.length} Videos
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Video Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {visibleVideos.map((video) => (
                <div 
                    key={video.id} 
                    className="group bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-all hover:border-gc-red/30"
                    onClick={() => openVideo(video)}
                >
                    <div className="relative aspect-video bg-black overflow-hidden">
                        <img 
                            src={video.thumbnail} 
                            alt={video.title} 
                            className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-red-600/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play size={20} className="fill-white text-white ml-1" />
                            </div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded-sm">
                            {video.duration}
                        </div>
                    </div>
                    <div className="p-4">
                        <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-gc-red transition-colors">
                            {video.title}
                        </h3>
                    </div>
                </div>
              ))}
            </div>

            {hasMore && (
                <div className="mt-12 text-center">
                    <button 
                        onClick={loadMore}
                        className="px-8 py-3 bg-white border border-slate-300 text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-gc-red hover:text-white hover:border-gc-red transition-colors"
                    >
                        Load more videos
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

      {/* Video Modal Overlay */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fadeIn" onClick={closeVideo}>
            <div className="relative w-full max-w-5xl bg-black rounded-sm overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
                <button 
                    onClick={closeVideo}
                    className="absolute top-4 right-4 z-10 text-white/70 hover:text-white bg-black/50 p-2 rounded-full hover:bg-red-600 transition-colors"
                >
                    <X size={24} />
                </button>
                <div className="aspect-video w-full">
                    <iframe 
                        src={`${selectedVideo.embedUrl}?autoplay=1`}
                        title={selectedVideo.title}
                        className="w-full h-full"
                        allowFullScreen
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>
                </div>
                <div className="p-6 bg-white">
                    <h2 className="text-xl font-bold text-slate-900">{selectedVideo.title}</h2>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default VideosPage;