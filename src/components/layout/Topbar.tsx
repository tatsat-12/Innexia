import React from 'react';
import { Menu, Ticket, PauseCircle, Grid, Bell, FileText, Calendar, Settings, LogOut } from 'lucide-react';

interface TopbarProps {
  toggleSidebar: () => void;
}

export default function Topbar({ toggleSidebar }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 bg-brand-light text-brand-blue rounded-md hover:bg-blue-100 transition-colors md:hidden"
        >
          <Menu size={20} />
        </button>
        <button 
          onClick={toggleSidebar}
          className="p-2 bg-brand-light text-brand-blue rounded-md hover:bg-blue-100 transition-colors hidden md:block"
        >
          <Menu size={20} />
        </button>

        {/* Dropdown placeholder */}
        <div className="flex items-center gap-2 cursor-pointer text-slate-700 hover:text-brand-blue transition-colors">
          <span className="text-sm font-medium">Dungra Villa</span>
          <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Action icons */}
        <div className="hidden sm:flex items-center gap-2 text-slate-500">
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><Ticket size={20} /></button>
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><PauseCircle size={20} /></button>
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><Grid size={20} /></button>
          
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-orange-400 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">2</span>
          </button>
          
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><FileText size={20} /></button>
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><Calendar size={20} /></button>
          <button className="p-1.5 hover:text-brand-blue hover:bg-brand-light rounded-md transition-colors"><Settings size={20} /></button>
        </div>
        
        {/* Logout */}
        <div className="pl-2 border-l border-gray-200 ml-1">
          <button className="p-1.5 text-slate-500 hover:text-red-500 rounded-md transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
