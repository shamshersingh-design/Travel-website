import React from 'react';
import { NavItem } from '../types';
import { LayoutDashboard, MessageSquare, PlusCircle, Package, Plane, LogOut, Globe } from 'lucide-react';

interface SidebarProps {
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
  onViewWebsite: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate, onViewWebsite }) => {
  const navItems = [
    { id: NavItem.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: NavItem.INQUIRIES, label: 'Inquiries', icon: MessageSquare },
    { id: NavItem.NEW_INQUIRY, label: 'Quick Inquiry', icon: PlusCircle },
    { id: NavItem.PACKAGES, label: 'Packages', icon: Package },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <div className="bg-blue-500 p-2 rounded-lg">
          <Plane className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">TravelAdmin<span className="text-blue-400">AI</span></h1>
          <p className="text-xs text-slate-400">Agent Portal</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700 space-y-2">
         <button 
          onClick={onViewWebsite}
          className="w-full flex items-center gap-3 px-4 py-3 text-emerald-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-dashed border-slate-600 hover:border-emerald-400"
         >
          <Globe size={20} />
          <span>View Live Site</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;