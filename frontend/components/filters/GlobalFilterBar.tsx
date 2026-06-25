import React from 'react';
import { Filter, Calendar, MapPin } from 'lucide-react';

export default function GlobalFilterBar({ title, subtitle, rightElement }: { title: string, subtitle?: string, rightElement?: React.ReactNode }) {
  return (
    <div className="w-full bg-[#0b0f19] border-b border-slate-800 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0 z-20">
      <div>
        <h1 className="text-xl font-light text-slate-100 tracking-tight">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
      
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-md shadow-sm">
          <MapPin size={14} className="text-slate-500" />
          <select className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer w-32 truncate">
            <option>All Jurisdictions</option>
            <option>Bangalore Urban</option>
            <option>Mysore</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-md shadow-sm">
          <Calendar size={14} className="text-slate-500" />
          <select className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 24 Hours</option>
          </select>
        </div>
        {rightElement}
      </div>
    </div>
  );
}
