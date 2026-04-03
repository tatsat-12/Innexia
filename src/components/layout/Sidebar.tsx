import React from 'react';
import { 
  Building2, 
  LayoutDashboard, 
  Home, 
  Wind, 
  ClipboardList, 
  FolderDown, 
  CalendarClock, 
  TrendingUp, 
  FileSignature, 
  FileBox 
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Front Desk', icon: Home, path: '/front-desk', hasDropdown: true },
    { name: 'Housekeeping', icon: Wind, path: '/housekeeping' },
    { name: 'Work Order', icon: ClipboardList, path: '/work-order' },
    { name: 'Manage', icon: FolderDown, path: '/manage', hasDropdown: true },
    { name: 'Schedule', icon: CalendarClock, path: '/schedule' },
    { name: 'Sales', icon: TrendingUp, path: '/sales' },
    { name: 'Contract', icon: FileSignature, path: '/contract' },
    { name: 'Reports', icon: FileBox, path: '/reports' },
  ];

  return (
    <aside 
      className={`fixed inset-y-0 left-0 bg-brand-900 border-r border-slate-800 shadow-xl shadow-slate-900/20 z-50 transition-all duration-300 ease-in-out md:relative flex-shrink-0 flex flex-col ${
        isOpen ? 'w-[260px] translate-x-0' : 'w-[260px] -translate-x-full md:translate-x-0 md:-ml-[260px]'
      }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="flex items-center justify-center p-6 border-b border-white/10 flex-col relative overflow-hidden">
        {/* Subtle glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-brand-accent/20 rounded-full blur-[40px] pointer-events-none"></div>

        <div className="flex flex-col items-center justify-center mb-6 h-[50px] relative z-10 w-full bg-white rounded flex p-2">
          {/* Keep original logo file but handle contrast with white box since we went dark theme */}
          <img src="/inn-login.png" alt="Innexia Logo" className={`object-contain transition-all duration-300 ${isOpen ? 'h-full opacity-100' : 'h-8 opacity-0 hidden'}`} />
        </div>
        <div className="w-full text-left self-start pt-2 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-800 border border-white/10 flex items-center justify-center font-bold text-white shadow-inner">
            DP
          </div>
          <div>
            <p className="text-sm font-bold text-white tracking-wide">Divyesh Patel</p>
            <p className="text-xs text-brand-accent font-semibold tracking-wider">ADMIN</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 flex flex-col gap-1.5 px-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 768) setIsOpen(false);
              }}
              className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-brand-blue/20 text-brand-blue border border-brand-accent/20' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <item.icon size={18} className={`${isActive ? 'text-brand-accent' : 'text-slate-500 group-hover:text-slate-300'} transition-colors`} />
                <span className={`text-sm tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
              </div>
              {item.hasDropdown && (
                <svg className={`w-4 h-4 transition-colors ${isActive ? 'text-brand-accent' : 'text-slate-600 group-hover:text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
