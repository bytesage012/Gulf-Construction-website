import React, { useState } from 'react';
import DigitalEditionSidebar from '../Sidebar/DigitalEditionSidebar';
import { PDF_ARCHIVE_DATA } from './constants';
import { FileText, Download } from 'lucide-react';

const PdfArchivePage: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('2026');
  
  // Get unique years from data
  const years = Array.from(new Set(PDF_ARCHIVE_DATA.map(item => item.year))).sort((a, b) => Number(b) - Number(a));
  
  const filteredIssues = PDF_ARCHIVE_DATA.filter(item => item.year === selectedYear);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-widest border-l-4 border-gc-red pl-4">
            PDF Archive
          </h1>
          <div className="text-sm text-slate-500">
             Download Past Issues
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 border border-gray-200 rounded-sm shadow-sm">
                
                {/* Filters */}
                <div className="mb-8 flex items-center gap-4">
                    <label className="font-bold text-slate-700 text-sm">Select Year:</label>
                    <select 
                        value={selectedYear} 
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="border border-gray-300 rounded-sm p-2 text-sm font-medium focus:border-gc-red focus:outline-none"
                    >
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                </div>

                {/* Issues List */}
                <div className="border border-gray-100 rounded-sm overflow-hidden">
                    {filteredIssues.length > 0 ? (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-900 font-bold uppercase text-xs border-b border-gray-200">
                                <tr>
                                    <th className="p-4">Issue</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredIssues.map((issue) => (
                                    <tr key={issue.id} className="hover:bg-red-50 transition-colors group">
                                        <td className="p-4 font-bold text-slate-800 group-hover:text-gc-red flex items-center gap-3">
                                            <FileText size={16} className="text-gray-400 group-hover:text-gc-red" />
                                            {issue.title}
                                        </td>
                                        <td className="p-4 text-slate-500">{issue.month} {issue.year}</td>
                                        <td className="p-4 text-right">
                                            <a 
                                                href={issue.downloadUrl} 
                                                className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-sm text-xs font-bold uppercase hover:bg-gc-red hover:text-white hover:border-gc-red transition-all"
                                            >
                                                <Download size={12} /> Download
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="p-8 text-center text-slate-500">
                            No issues found for this year.
                        </div>
                    )}
                </div>

            </div>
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

export default PdfArchivePage;