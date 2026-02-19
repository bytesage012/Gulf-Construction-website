import React, { useState } from 'react';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import { DIGITAL_ARCHIVE_DATA } from './constants';
import { BookOpen } from 'lucide-react';

const DigitalArchivePage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('All');
  
  // Get unique years from data
  const years = ['All', ...Array.from(new Set(DIGITAL_ARCHIVE_DATA.map(item => item.year))).sort((a, b) => Number(b) - Number(a))];
  
  const filteredIssues = selectedYear === 'All' 
    ? DIGITAL_ARCHIVE_DATA 
    : DIGITAL_ARCHIVE_DATA.filter(item => item.year === selectedYear);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            Digital Archive
          </h1>
          <div className="text-sm text-slate-500">
             Interactive Magazine Issues
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            
            {/* Year Filters */}
            <div className="mb-10 flex flex-wrap gap-2">
                {years.map(year => (
                    <button 
                        key={year} 
                        onClick={() => setSelectedYear(year)}
                        className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                            selectedYear === year 
                            ? 'bg-gc-red text-white border-gc-red shadow-md' 
                            : 'bg-white text-slate-600 border-gray-200 hover:border-gc-red hover:text-gc-red'
                        }`}
                    >
                        {year}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredIssues.map((issue) => (
                    <div key={issue.id} className="group bg-white p-3 border border-gray-100 shadow-sm hover:shadow-lg transition-all rounded-sm">
                        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-3 rounded-sm">
                            <img 
                                src={issue.coverUrl} 
                                alt={issue.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Overlay */}
                            <a 
                                href={issue.link}
                                className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <div className="w-12 h-12 bg-gc-red rounded-full flex items-center justify-center text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <BookOpen size={20} />
                                </div>
                                <span className="text-white text-xs font-bold uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75">Read Now</span>
                            </a>
                        </div>
                        <div className="text-center">
                            <h3 className="text-sm font-bold text-slate-900 group-hover:text-gc-red transition-colors">{issue.month}</h3>
                            <span className="text-xs text-slate-500">{issue.year}</span>
                        </div>
                    </div>
                ))}
            </div>

            {filteredIssues.length === 0 && (
                <div className="p-12 text-center border border-dashed border-gray-300 rounded-sm">
                    <p className="text-slate-500">No digital issues found for this period.</p>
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

export default DigitalArchivePage;