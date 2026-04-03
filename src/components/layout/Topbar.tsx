import React from 'react';
import { Menu, Ticket, PauseCircle, Grid, Bell, FileText, Calendar, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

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
          
          <Popover>
            <PopoverTrigger className="relative p-2 text-slate-500 hover:text-brand-blue hover:bg-slate-100 rounded-lg transition-all group">
              <Bell className="w-5 h-5 group-hover:fill-slate-100" />
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full border border-white">2</span>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border-slate-200">
              <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <span className="font-semibold tracking-tight text-slate-800">Notifications</span>
              </div>
              <div className="flex flex-col max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                <div className="p-4 hover:bg-slate-50 border-b border-slate-50 flex gap-3 cursor-pointer transition-colors bg-blue-50/30">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-brand-blue flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800 font-semibold tracking-wide">Work order #1204 updated</p>
                    <p className="text-[13px] text-slate-500 mt-0.5 leading-relaxed">Status changed to In Progress by Alex M.</p>
                    <p className="text-xs text-brand-blue/80 font-medium mt-1.5">10 mins ago</p>
                  </div>
                </div>
                <div className="p-4 hover:bg-slate-50 flex gap-3 cursor-pointer transition-colors bg-blue-50/30">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-brand-blue flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-800 font-semibold tracking-wide">New booking received</p>
                    <p className="text-[13px] text-slate-500 mt-0.5 leading-relaxed">Booking for Room 204 received from Expedia.</p>
                    <p className="text-xs text-brand-blue/80 font-medium mt-1.5">1 hour ago</p>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-slate-100 text-center bg-slate-50 rounded-b-xl cursor-pointer hover:text-brand-blue transition-colors group">
                <span className="text-[13px] font-semibold text-slate-600 group-hover:text-brand-blue transition-colors">View all notifications</span>
              </div>
            </PopoverContent>
          </Popover>
          <ActionButton icon={FileText} />
          <ActionButton icon={Calendar} />
          <ActionButton icon={Settings} />
        </div>
        
        {/* Logout */}
        <div className="lg:border-l lg:border-slate-200 lg:pl-4 flex items-center">
          <Link to="/login" className="flex items-center gap-2 p-2 px-3 text-slate-500 hover:text-brand-danger hover:bg-red-50 rounded-lg transition-all font-semibold text-sm">
            <LogOut size={18} />
            <span className="hidden sm:block">Logout</span>
          </Link>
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
