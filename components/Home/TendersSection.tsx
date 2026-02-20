import React from 'react';
import { TENDERS } from './constants';
import { FileText, Clock, ArrowRight, Briefcase } from 'lucide-react';
import FadeIn from '../Animations/FadeIn';

const TendersSection: React.FC = () => {
  return (
    <section id="tenders" className="py-16 bg-white border-t border-gray-200">
      <div className="container mx-auto px-6">
        <FadeIn className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-gc-red text-white rounded-sm">
             <Briefcase size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900">Latest Tenders</h2>
            <p className="text-slate-500 text-sm">Exclusive opportunities from across the GCC</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="bg-white border border-gray-100 shadow-sm rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Tender Title</th>
                  <th className="p-4 font-semibold">Client</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Closing Date</th>
                  <th className="p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {TENDERS.map((tender) => (
                  <tr key={tender.id} className="hover:bg-red-50 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                         <FileText size={16} className="text-gray-400 group-hover:text-gc-red" />
                         <span className="font-semibold text-slate-900 group-hover:text-gc-red">{tender.title}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600">{tender.client}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-sm font-medium">
                        {tender.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} className={tender.status === 'Closing Soon' ? 'text-gc-red' : 'text-gray-400'} />
                        <span className={tender.status === 'Closing Soon' ? 'text-gc-red font-bold' : ''}>{tender.closingDate}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <button className="text-xs font-bold text-slate-900 border border-slate-300 px-3 py-1.5 hover:bg-gc-red hover:text-white hover:border-gc-red transition-all">
                        VIEW DETAILS
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
             <a href="#" className="text-sm font-bold text-slate-900 hover:text-gc-red transition-colors inline-flex items-center gap-2">
               View All 142 Active Tenders <ArrowRight size={16} />
             </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default TendersSection;