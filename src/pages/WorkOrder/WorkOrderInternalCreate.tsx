import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Datepicker from "react-tailwindcss-datepicker";

export default function WorkOrderInternalCreate() {
  const navigate = useNavigate();
  const [woDate, setWoDate] = useState({
    startDate: new Date(),
    endDate: new Date()
  });
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(new Date().setDate(new Date().getDate() + 7))
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
        <span className="hover:text-brand-blue transition-colors cursor-pointer" onClick={() => navigate('/work-order')}>Work Order - Internal</span>
        <span>/</span>
        <span className="font-semibold text-slate-900">Maintain Work Order</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border-b border-slate-50 pb-2">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Work Order For</label>
            <div className="w-full sm:w-2/3 flex flex-wrap gap-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="woFor" className="w-4 h-4 text-brand-blue border-slate-300 focus:ring-brand-blue" defaultChecked />
                <span className="text-sm font-medium text-slate-700 group-hover:text-brand-blue transition-colors">Room</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="woFor" className="w-4 h-4 text-brand-blue border-slate-300 focus:ring-brand-blue" />
                <span className="text-sm font-medium text-slate-700 group-hover:text-brand-blue transition-colors">Location</span>
              </label>
            </div>
          </div>
          <div className="hidden lg:block"></div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Work Order Date<span className="text-brand-danger ml-1">*</span></label>
            <div className="w-full sm:w-2/3 relative">
              <Datepicker 
                primaryColor={"indigo"}
                useRange={false}
                asSingle={true}
                value={woDate} 
                onChange={(v) => setWoDate(v as any)} 
                inputClassName="w-full border border-brand-border rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors"
                toggleClassName="absolute bg-brand-blue text-white rounded-r-lg right-0 h-full px-3 text-gray-400 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Start-End Date</label>
            <div className="w-full sm:w-2/3 relative">
              <Datepicker 
                primaryColor={"indigo"}
                value={dateRange} 
                onChange={(v) => setDateRange(v as any)} 
                inputClassName="w-full border border-brand-border rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors"
                toggleClassName="absolute bg-brand-blue text-white rounded-r-lg right-0 h-full px-3 text-gray-400 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Floor</label>
            <div className="w-full sm:w-2/3 flex shadow-sm rounded-lg">
              <input type="text" className="flex-1 border border-r-0 border-brand-border rounded-l-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors" />
              <button className="bg-brand-800 hover:bg-brand-900 text-white font-semibold text-xs px-4 rounded-r-lg transition-colors whitespace-nowrap">Select<br/>All</button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Room Type</label>
            <div className="w-full sm:w-2/3">
              <input type="text" className="w-full border border-brand-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors shadow-sm" />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-x-16 mt-2">
            <div className="hidden lg:block"></div> 
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Rooms<span className="text-brand-danger ml-1">*</span></label>
              <div className="w-full sm:w-2/3 flex flex-col">
                <div className="flex shadow-sm rounded-lg">
                  <input type="text" className="flex-1 border border-r-0 border-brand-danger rounded-l-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-danger/20 focus:border-brand-danger bg-red-50 hover:bg-white transition-colors" />
                  <button className="bg-brand-800 hover:bg-brand-900 text-white font-semibold text-xs px-4 rounded-r-lg transition-colors whitespace-nowrap">Select<br/>All</button>
                </div>
                <span className="text-xs font-semibold text-brand-danger mt-1.5 ml-1">Room is required</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Assign To</label>
            <div className="w-full sm:w-2/3">
              <select className="w-full border border-brand-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors text-slate-800 shadow-sm appearance-none cursor-pointer">
                <option>Select an employee</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Reviewer</label>
            <div className="w-full sm:w-2/3">
              <select className="w-full border border-brand-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors text-slate-800 shadow-sm appearance-none cursor-pointer">
                <option>Binita Solanki</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Reason<span className="text-brand-danger ml-1">*</span></label>
            <div className="w-full sm:w-2/3 flex flex-col">
              <select className="w-full border border-brand-danger rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-danger/20 focus:border-brand-danger bg-red-50 hover:bg-white transition-colors appearance-none cursor-pointer shadow-sm">
                <option></option>
              </select>
              <span className="text-xs font-semibold text-brand-danger mt-1.5 ml-1">Reason is required</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            <label className="w-full sm:w-1/3 text-sm font-semibold text-slate-700 sm:text-right">Take Rooms Out Of Order</label>
            <div className="w-full sm:w-2/3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-blue/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-blue"></div>
              </label>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 pt-4 border-t border-slate-50">
            <label className="w-full sm:w-1/6 text-sm font-semibold text-slate-700 sm:text-right pt-2 min-w-[120px]">Remark</label>
            <div className="flex-1 lg:max-w-5xl">
              <textarea className="w-full border border-brand-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue bg-slate-50 hover:bg-white transition-colors shadow-sm min-h-[120px] resize-y" placeholder="Add any additional remarks..."></textarea>
            </div>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-brand-border flex flex-wrap justify-end gap-3">
          <button className="flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-accent text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm shadow-brand-blue/30 active:scale-95">
            + Create Work Order
          </button>
          <button 
            onClick={() => navigate('/work-order')}
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:text-brand-danger hover:border-brand-danger text-slate-600 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all active:scale-95 shadow-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
