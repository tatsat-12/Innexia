import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CornerUpLeft } from 'lucide-react';

export default function WorkOrderList() {
  const [activeTab, setActiveTab] = useState<'open' | 'completed'>('open');
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-slate-700">Work Order</h1>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => navigate('/work-order/create-internal')}
            className="bg-brand-900 hover:bg-brand-800 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            + Create Internal Work Order
          </button>
          <button 
            onClick={() => navigate('/work-order/create-external')}
            className="bg-brand-900 hover:bg-brand-800 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
          >
            + Create External Work Order
          </button>
        </div>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <p className="text-xs text-brand-900 font-semibold">*Note: This search will give you combined result for all columns from all tabs.</p>
          <input 
            type="text" 
            placeholder="Search.." 
            className="border border-slate-200 rounded px-3 py-1.5 text-sm w-full sm:w-64 focus:outline-none focus:ring-1 focus:ring-brand-blue"
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-4 pt-2">
          <button 
            onClick={() => setActiveTab('open')}
            className={`px-6 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'open' ? 'border-brand-blue text-brand-blue bg-white border-x border-t rounded-t-lg -mb-[1px]' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Open
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'completed' ? 'border-brand-blue text-brand-blue bg-white border-x border-t rounded-t-lg -mb-[1px]' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Completed
          </button>
        </div>

        {/* Table Head */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-slate-600 font-bold border-b-4 border-gray-100">
              <tr>
                {activeTab === 'open' && <th className="px-4 py-4 w-12"><input type="checkbox" className="w-4 h-4 rounded border-gray-300" /></th>}
                <th className="px-4 py-4">{activeTab === 'completed' ? 'Room No' : 'Work Order Date'}</th>
                {activeTab === 'open' && <th className="px-4 py-4">Room No</th>}
                <th className="px-4 py-4">Start Date</th>
                <th className="px-4 py-4">End Date</th>
                {activeTab === 'completed' && <th className="px-4 py-4">Completed Date</th>}
                <th className="px-4 py-4">Reason</th>
                <th className="px-4 py-4">Reviewer</th>
                <th className="px-4 py-4">Assigned To</th>
                {activeTab === 'completed' && <th className="px-4 py-4">Remark</th>}
              </tr>
            </thead>
            <tbody>
              {/* Empty State */}
              <tr>
                <td colSpan={10} className="px-6 py-12 text-center text-slate-300 font-bold text-2xl">
                  No Data Found!
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-white border-t border-gray-100 flex flex-wrap justify-end gap-2">
           {activeTab === 'open' ? (
             <>
              <button className="flex items-center gap-2 bg-brand-success hover:bg-teal-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
                <Check size={16} /> Complete Work Order
              </button>
              <button className="flex items-center gap-2 bg-brand-warning hover:bg-yellow-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
                <CornerUpLeft size={16} /> Return To Housekeeping
              </button>
             </>
           ) : (
             <>
              <button className="flex items-center gap-2 bg-brand-danger hover:bg-red-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
                <Check size={16} /> Open Work Order
              </button>
              <button className="flex items-center gap-2 bg-brand-warning hover:bg-yellow-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
                <CornerUpLeft size={16} /> Return To Housekeeping
              </button>
             </>
           )}
        </div>
      </div>
    </div>
  );
}
