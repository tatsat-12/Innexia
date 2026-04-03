import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function WorkOrderInternalCreate() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-slate-500 mb-2">
        <span className="hover:text-brand-blue cursor-pointer" onClick={() => navigate('/work-order')}>Work Order - Internal</span>
        <span>&gt;</span>
        <span className="font-bold text-slate-700">Maintain Work Order</span>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-100 p-4 sm:p-6 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 border-b border-white pb-1">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Work Order For</label>
            <div className="w-full sm:w-2/3 flex flex-wrap gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="woFor" className="w-4 h-4 text-brand-900 border-gray-300 focus:ring-brand-blue" defaultChecked />
                <span className="text-sm text-slate-600">Room</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="woFor" className="w-4 h-4 text-brand-900 border-gray-300 focus:ring-brand-blue" />
                <span className="text-sm text-slate-600">Location</span>
              </label>
            </div>
          </div>
          <div className="hidden lg:block"></div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Work Order Date<span className="text-red-500">*</span></label>
            <div className="w-full sm:w-2/3">
              <input type="date" className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue" defaultValue="2026-04-03" />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Start-End Date</label>
            <div className="w-full sm:w-2/3">
              <input type="text" className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue" defaultValue="04-03-2026 to 04-10-2026" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Floor</label>
            <div className="w-full sm:w-2/3 flex">
              <input type="text" className="flex-1 border border-slate-200 rounded-l px-3 py-2 text-sm focus:outline-none focus:border-brand-blue" />
              <button className="bg-brand-900 text-white font-semibold text-xs px-3 rounded-r whitespace-nowrap">Select<br/>All</button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Room Type</label>
            <div className="w-full sm:w-2/3">
              <input type="text" className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue" />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-x-12 mt-2">
            <div className="hidden lg:block"></div> 
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Rooms<span className="text-red-500">*</span></label>
              <div className="w-full sm:w-2/3 flex flex-col">
                <div className="flex">
                  <input type="text" className="flex-1 border border-slate-200 rounded-l px-3 py-2 text-sm focus:outline-none focus:border-red-500" />
                  <button className="bg-brand-900 text-white font-semibold text-xs px-3 rounded-r whitespace-nowrap">Select<br/>All</button>
                </div>
                <span className="text-xs text-red-500 mt-1">Room is required</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Assign To</label>
            <div className="w-full sm:w-2/3">
              <select className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white text-slate-500">
                <option>Select an employee</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Reviewer</label>
            <div className="w-full sm:w-2/3">
              <select className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white">
                <option>Binita Solanki</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Reason<span className="text-red-500">*</span></label>
            <div className="w-full sm:w-2/3 flex flex-col">
              <select className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-red-500 bg-white">
                <option></option>
              </select>
              <span className="text-xs text-red-500 mt-1">Reason is required</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="w-full sm:w-1/3 text-sm font-bold text-slate-700 sm:text-right">Take Rooms Out Of Order</label>
            <div className="w-full sm:w-2/3">
              <input type="checkbox" className="w-5 h-5 border-gray-300 rounded text-brand-900 focus:ring-brand-blue" />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4">
            <label className="w-full sm:w-1/6 text-sm font-bold text-slate-700 sm:text-right pt-2 min-w-[120px]">Remark</label>
            <div className="flex-1 lg:max-w-5xl">
              <textarea className="w-full border border-slate-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue min-h-[100px]"></textarea>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-4 border-t border-gray-100 flex flex-wrap justify-end gap-2">
          <button className="flex items-center gap-2 bg-brand-900 hover:bg-brand-800 text-white px-4 py-2 rounded text-sm font-bold transition-colors">
            + Create Work Order
          </button>
          <button 
            onClick={() => navigate('/work-order')}
            className="flex items-center gap-2 bg-[#ff5b73] hover:bg-red-500 text-white px-4 py-2 rounded text-sm font-bold transition-colors"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
