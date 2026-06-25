'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Map as MapIcon, Network, List, Bot, FileText, Settings, ShieldAlert } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  
  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Geospatial', href: '/map', icon: MapIcon },
    { name: 'Network Graph', href: '/network', icon: Network },
    { name: 'Incident Log', href: '/incidents', icon: List },
    { name: 'Intelligence Copilot', href: '/copilot', icon: Bot },
    { name: 'Briefings', href: '/reports', icon: FileText },
  ];

  return (
    <div className="w-64 h-screen bg-[#0b0f19] border-r border-slate-800 flex flex-col flex-shrink-0">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-slate-800 border border-slate-600 rounded flex items-center justify-center text-sm font-bold text-slate-300">
            SG
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-slate-200 leading-tight">SodhaneGPT</h1>
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Intelligence OS</div>
          </div>
        </div>
      </div>
      
      <div className="flex-grow p-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-3 px-3 mt-2">Core Modules</div>
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${isActive ? 'bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'}`}
            >
              <item.icon size={18} className={isActive ? 'text-primary' : 'text-slate-500'} />
              {item.name}
            </Link>
          )
        })}

        <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-3 px-3 mt-8">System</div>
        <Link 
          href="/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${pathname === '/settings' ? 'bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'}`}
        >
          <Settings size={18} className={pathname === '/settings' ? 'text-primary' : 'text-slate-500'} />
          Workspace Settings
        </Link>
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3 p-3 rounded-md border border-slate-800 bg-panel">
          <ShieldAlert size={20} className="text-slate-500" />
          <div>
            <div className="text-xs font-semibold text-slate-300">Analyst A-14</div>
            <div className="text-[10px] text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              Secure Session
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
