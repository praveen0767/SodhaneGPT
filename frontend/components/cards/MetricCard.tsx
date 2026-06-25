import React from 'react';

export default function MetricCard({ title, value, trend, isAlert, onClick, actionLabel }: { title: string, value: string | number, trend?: string, isAlert?: boolean, onClick?: () => void, actionLabel?: string }) {
  return (
    <div 
      onClick={onClick}
      className={`bg-panel border ${isAlert ? 'border-danger/50' : 'border-slate-800'} p-5 rounded-lg shadow-sm ${onClick ? 'cursor-pointer hover:bg-panelHover transition-colors group' : ''}`}
    >
      <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 group-hover:text-slate-400">{title}</h3>
      <div className={`text-3xl font-light tracking-tight ${isAlert ? 'text-danger' : 'text-slate-100'}`}>
        {value}
      </div>
      {trend && (
        <div className={`text-xs mt-2 ${trend.startsWith('↑') ? 'text-danger' : 'text-slate-400'}`}>
          {trend}
        </div>
      )}
      {onClick && actionLabel && (
        <div className="text-xs text-slate-500 mt-3 pt-2 border-t border-slate-800 group-hover:text-primary transition-colors">
          {actionLabel} &rarr;
        </div>
      )}
    </div>
  );
}
