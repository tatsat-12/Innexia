import React from 'react';
import { Menu, Ticket, PauseCircle, Grid, Bell, FileText, Calendar, Settings, LogOut, ChevronDown } from 'lucide-react';

interface TopbarProps {
  toggleSidebar: () => void;
}

export default function Topbar({ toggleSidebar }: TopbarProps) {
  return (
    <header className="h-[72px] bg-white border-b border-brand-border flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40 shadow-sm shadow-slate-100">
      <div className="flex items-center gap-4 sm:gap-6">
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 hover:text-brand-blue rounded-lg transition-all md:hidden"
        >
          <Menu size={22} />
        </button>
        <button 
          onClick={toggleSidebar}
          className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 hover:text-brand-blue rounded-lg transition-all hidden md:block"
        >
          <Menu size={22} />
        </button>

        {/* Dropdown placeholder */}
        <div className="flex items-center gap-2 cursor-pointer text-slate-800 hover:text-brand-blue transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200">
          <BuildingIcon />
          <span className="text-sm font-bold tracking-tight">Dungra Villa</span>
          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        {/* Action icons */}
        <div className="hidden lg:flex items-center gap-1 text-slate-500 pr-4">
          <ActionButton icon={Ticket} />
          <ActionButton icon={PauseCircle} />
          <ActionButton icon={Grid} />
          
          <button className="p-2 hover:text-brand-blue hover:bg-slate-100 rounded-lg transition-all relative group mx-1">
            <Bell size={20} className="group-hover:text-brand-blue" />
            <span className="absolute top-1.5 right-1.5 w-[18px] h-[18px] bg-brand-danger text-white text-[10px] font-bold flex items-center justify-center rounded-full border-[2px] border-white ring-2 ring-white transform group-hover:scale-110 transition-transform">2</span>
          </button>
          
          <ActionButton icon={FileText} />
          <ActionButton icon={Calendar} />
          <ActionButton icon={Settings} />
        </div>
        
        {/* Logout */}
        <div className="lg:border-l lg:border-slate-200 lg:pl-4 flex items-center">
          <button className="flex items-center gap-2 p-2 px-3 text-slate-500 hover:text-brand-danger hover:bg-red-50 rounded-lg transition-all font-semibold text-sm">
            <LogOut size={18} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function ActionButton({ icon: Icon }: { icon: any }) {
  return (
    <button className="p-2 hover:text-brand-blue hover:bg-slate-100 rounded-lg transition-all">
      <Icon size={20} />
    </button>
  );
}

function BuildingIcon() {
  return (
    <svg className="w-5 h-5 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );
}
