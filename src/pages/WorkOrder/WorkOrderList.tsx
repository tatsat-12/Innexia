import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CornerUpLeft, Search, Plus } from 'lucide-react';

export default function WorkOrderList() {
  const [activeTab, setActiveTab] = useState<'open' | 'completed'>('open');
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Work Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and track all facility maintenance requests</p>
        </div>
        <div className="flex flex-wrap gap-3 mt-2 sm:mt-0">
          <button 
            onClick={() => navigate('/work-order/create-internal')}
            className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95"
          >
            <Plus size={16} /> Internal
          </button>
          <button 
            onClick={() => navigate('/work-order/create-external')}
            className="flex items-center gap-2 bg-brand-blue hover:bg-brand-accent text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm shadow-brand-blue/30 active:scale-95"
          >
            <Plus size={16} /> External
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-brand-border overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-brand-border bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex rounded-lg overflow-hidden bg-white border border-slate-200 p-1 shadow-sm w-full sm:w-auto">
            <button 
              onClick={() => setActiveTab('open')}
              className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${
                activeTab === 'open' ? 'bg-white shadow-sm text-brand-blue ring-1 ring-slate-100' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Open
            </button>
            <button 
              onClick={() => setActiveTab('completed')}
               className={`px-6 py-2 text-sm font-bold rounded-md transition-all ${
                activeTab === 'completed' ? 'bg-white shadow-sm text-brand-blue ring-1 ring-slate-100' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Completed
            </button>
          </div>
          
          <div className="w-full sm:w-72 relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
               <Search size={16} className={`${searchFocused ? 'text-brand-blue' : 'text-slate-400'} transition-colors`} />
             </div>
             <input 
               type="text" 
               placeholder="Search work orders..." 
               onFocus={() => setSearchFocused(true)}
               onBlur={() => setSearchFocused(false)}
               className="w-full border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all shadow-sm"
             />
          </div>
        </div>

        {/* Table Head */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-slate-500 bg-slate-50/80 font-semibold border-b border-brand-border">
              <tr>
                {activeTab === 'open' && <th className="px-5 py-4 w-12"><input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue bg-white" /></th>}
                <th className="px-5 py-4">{activeTab === 'completed' ? 'Room No' : 'Work Order Date'}</th>
                {activeTab === 'open' && <th className="px-5 py-4">Room No</th>}
                <th className="px-5 py-4">Start Date</th>
                <th className="px-5 py-4">End Date</th>
                {activeTab === 'completed' && <th className="px-5 py-4">Completed Date</th>}
                <th className="px-5 py-4">Reason</th>
                <th className="px-5 py-4">Reviewer</th>
                <th className="px-5 py-4">Assigned To</th>
                {activeTab === 'completed' && <th className="px-5 py-4">Remark</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Empty State */}
              <tr>
                <td colSpan={10} className="px-6 py-24 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                      <Search size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">No Work Orders Found</h3>
                    <p className="text-slate-500 max-w-sm">There are currently no records matching your selected tab and search criteria.</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-50/50 border-t border-brand-border flex flex-wrap justify-end gap-3">
           {activeTab === 'open' ? (
             <>
              <button className="flex items-center gap-2 bg-brand-success hover:bg-[#0ea5e9] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95">
                <Check size={16} /> Complete Order
              </button>
              <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-brand-warning px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95">
                <CornerUpLeft size={16} /> Return To Housekeeping
              </button>
             </>
           ) : (
             <>
              <button className="flex items-center gap-2 bg-brand-danger hover:bg-red-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95">
                <Check size={16} /> Re-open Order
              </button>
              <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-brand-warning px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95">
                <CornerUpLeft size={16} /> Return To Housekeeping
              </button>
             </>
           )}
        </div>
      </div>
    </div>
  );
}
