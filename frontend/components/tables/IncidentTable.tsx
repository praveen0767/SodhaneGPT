'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function IncidentTable({ incidents, hotspotId, compact = false, onRowClick }: { incidents: any[], hotspotId?: string | null, compact?: boolean, onRowClick?: (id: string) => void }) {
  const router = useRouter();

  return (
    <div className="bg-panel border border-slate-800 rounded-lg shadow-sm overflow-hidden">
      {hotspotId && (
        <div className="px-4 py-2 border-b border-warning/30 bg-warning/10 text-warning text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-warning animate-pulse"></span>
          Filtered by Hotspot Context: {hotspotId}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-800 text-xs text-slate-400 uppercase tracking-wider">
              <th className={`p-4 font-semibold ${compact ? 'hidden sm:table-cell' : ''}`}>Incident Ref</th>
              <th className="p-4 font-semibold">Classification</th>
              <th className="p-4 font-semibold">MO / Type</th>
              <th className={`p-4 font-semibold ${compact ? 'hidden' : ''}`}>Timestamp</th>
              <th className="p-4 font-semibold text-center">Severity</th>
              <th className="p-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-sm text-slate-300">
            {incidents.length === 0 && (
              <tr><td colSpan={6} className="p-8 text-center text-slate-500 font-light">No records matched query criteria.</td></tr>
            )}
            {incidents.map(inc => (
              <tr 
                key={inc.id} 
                onClick={() => onRowClick && onRowClick(inc.id)}
                className={`hover:bg-slate-800/50 transition-colors group ${onRowClick ? 'cursor-pointer' : ''}`}
              >
                <td className={`p-4 font-mono text-xs text-slate-400 ${compact ? 'hidden sm:table-cell' : ''}`}>{inc.id}</td>
                <td className="p-4 font-medium text-slate-200">{inc.title}</td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs">{inc.crimeType}</span>
                </td>
                <td className={`p-4 text-slate-400 text-xs ${compact ? 'hidden' : ''}`}>{inc.date}</td>
                <td className="p-4 text-center">
                  <span className={`font-bold text-xs ${inc.severity >= 4 ? 'text-danger' : inc.severity === 3 ? 'text-warning' : 'text-slate-400'}`}>
                    L{inc.severity}
                  </span>
                </td>
                <td className="p-4 text-right">
                  {!compact && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); router.push(`/network?query=${inc.id}`); }}
                      className="text-primary hover:text-primary-dark font-medium text-xs border border-transparent hover:border-primary/30 px-3 py-1.5 rounded transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                    >
                      Extract Graph
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
