import React from 'react';

export default function AnomalyList({ alerts }: { alerts: any[] }) {
  return (
    <div className="bg-panel border border-slate-800 rounded-lg shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-800 bg-slate-900/50">
        <h3 className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Active Intelligence Alerts</h3>
      </div>
      <div className="flex-grow overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="p-4 text-sm text-slate-500">No active anomalies detected.</div>
        ) : (
          <div className="divide-y divide-slate-800">
            {alerts.map((alert: any) => (
              <div key={alert.id} className="p-4 hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${alert.severity === 'High' ? 'bg-danger' : 'bg-warning'}`}></div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">{alert.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{alert.description}</p>
                    <div className="text-[10px] text-slate-500 mt-2 uppercase tracking-wide">
                      {new Date(alert.createdAt).toLocaleString()} • {alert.districtId}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
