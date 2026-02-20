import React from 'react';
import { PROJECTS } from './constants';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import FadeIn from '../Animations/FadeIn';
import StaggerContainer, { StaggerItem } from '../Animations/StaggerContainer';

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-900 text-white border-t-4 border-gc-red">
      <div className="container mx-auto px-6">
        <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h4 className="text-gc-red font-bold uppercase tracking-widest text-xs mb-2">Portfolio</h4>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Major Regional Projects</h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors mb-1">
            View Project Map <ArrowRight size={16} />
          </a>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS.map((project) => (
            <StaggerItem key={project.id} className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer border border-slate-700">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              
              <div className="absolute top-4 right-4">
                 <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm ${project.status === 'Completed' ? 'bg-green-600 text-white' : 'bg-gc-red text-white'}`}>
                    {project.status}
                 </span>
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                <h3 className="text-xl font-serif font-bold mb-2 leading-tight">{project.title}</h3>
                <div className="flex items-center gap-4 text-xs text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} className="text-gc-red" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} className="text-gc-red" />
                    Est. {project.completionYear}
                  </div>
                </div>
                <div className="h-0 group-hover:h-8 overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100 mt-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gc-red flex items-center gap-2">
                    View Updates <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default ProjectsSection;