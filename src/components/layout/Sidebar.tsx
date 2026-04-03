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
      className={`fixed inset-y-0 left-0 bg-white/40 backdrop-blur-[40px] backdrop-saturate-[2] border-r-[1.5px] border-white/80 shadow-[10px_0_40px_rgba(139,92,246,0.08)] z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:relative flex-shrink-0 flex flex-col ${isOpen ? 'w-[260px] translate-x-0' : 'w-[260px] -translate-x-full md:translate-x-0 md:-ml-[260px]'
        }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="flex flex-col w-full relative z-10 px-7 pb-4">
        {/* Crisp High-Res Logo */}
        <div className="flex justify-center  w-full transition-all">
          <img
            src="/inn-login.png"
            alt="Innexia Logo"
            className={`object-contain transition-all duration-300 ${isOpen ? 'w-[180px] h-auto opacity-100' : 'w-8 h-8 opacity-0 hidden'}`}
          />
        </div>

        {/* User Info (restoring original stacked text block natively) */}
        <div className="w-full text-left self-start flex flex-col mb-2">
          <p className="text-[16px] font-bold text-slate-400 tracking-wide">Divyesh Patel</p>
          <p className="text-[14px] text-slate-500 font-semibold tracking-wide">Admin</p>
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
              className={`flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-300 group ${isActive
                ? 'bg-white/60 text-violet-700 border border-white/80 shadow-[inset_0_2px_10px_rgba(255,255,255,0.7),0_4px_15px_rgba(139,92,246,0.06)] font-semibold'
                : 'text-slate-500 hover:bg-white/50 hover:text-violet-800 border border-transparent transition-all'
                }`}
            >
              <div className="flex items-center gap-3.5">
                <item.icon size={18} className={`${isActive ? 'text-violet-700' : 'text-slate-400 group-hover:text-violet-600'} transition-colors`} />
                <span className={`text-sm tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>{item.name}</span>
              </div>
              {item.hasDropdown && (
                <svg className={`w-4 h-4 transition-colors ${isActive ? 'text-violet-700' : 'text-slate-400 group-hover:text-slate-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
