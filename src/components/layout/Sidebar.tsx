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
      className={`fixed inset-y-0 left-0 bg-white shadow-xl z-50 transition-all duration-300 ease-in-out md:relative flex-shrink-0 flex flex-col ${
        isOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full md:translate-x-0 md:-ml-64'
      }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="flex items-center justify-center p-6 pb-2 border-b border-gray-100 flex-col">
        <div className="flex flex-col items-center justify-center text-brand-900 mb-4 h-[100px]">
          <img src="/inn-login.png" alt="Innexia Logo" className={`object-contain transition-all duration-300 ${isOpen ? 'h-full opacity-100' : 'h-8 opacity-0 hidden'}`} />
        </div>
        <div className="w-full text-left self-start pt-2">
          <p className="text-sm font-bold text-slate-700">Divyesh Patel</p>
          <p className="text-xs text-slate-500 font-medium">Admin</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 768) setIsOpen(false);
              }}
              className={`flex items-center justify-between px-3 py-2.5 rounded-md transition-colors ${
                isActive 
                  ? 'bg-brand-light text-brand-blue font-semibold' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-brand-blue font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className={isActive ? 'text-brand-blue' : 'text-slate-500'} />
                <span className="text-sm">{item.name}</span>
              </div>
              {item.hasDropdown && (
                <svg className="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
