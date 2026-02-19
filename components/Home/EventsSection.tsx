import React from 'react';
import { EVENTS } from './constants';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const EventsSection: React.FC = () => {
  return (
    <section id="events" className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b-2 border-gc-red pb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">Industry Diary</h2>
            <p className="text-slate-500 mt-2 text-sm">Key upcoming exhibitions and conferences</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gc-red hover:text-red-700 transition-colors mb-1">
            View Full Calendar <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENTS.map((event) => (
            <article key={event.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/3] rounded-sm mb-4">
                <img 
                  src={event.imageUrl} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-0 right-0 bg-gc-red text-white p-2">
                   <Calendar size={18} />
                </div>
              </div>
              <div>
                <span className="text-xs font-bold text-gc-red uppercase tracking-wide block mb-1">
                    {event.date}
                </span>
                <h3 className="text-lg font-serif font-bold text-slate-900 leading-snug mb-2 group-hover:text-gc-red transition-colors">
                    {event.title}
                </h3>
                <div className="flex items-start gap-2 text-xs text-slate-500">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{event.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;