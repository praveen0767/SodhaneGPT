'use client';
import React, { useState } from 'react';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import { Shield, Map as MapIcon, Database, Eye } from 'lucide-react';

export default function SettingsPage() {
  const [useMock, setUseMock] = useState(true);
  const [mapTheme, setMapTheme] = useState('dark');

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#0b0f19]">
      <GlobalFilterBar 
        title="Workspace Settings" 
        subtitle="Configure application preferences and data source toggles."
      />
      
      <div className="flex-grow overflow-y-auto p-6">
        <div className="max-w-4xl space-y-8">
          
          <section>
            <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
              <Database size={16} /> Data Connection
            </h2>
            <div className="bg-panel border border-slate-800 rounded-md p-5 flex items-start justify-between">
              <div>
                <h3 className="text-slate-200 font-medium text-sm">Local Mock Simulation</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-lg leading-relaxed">
                  When active, the application bypasses the live Zoho Catalyst backend and utilizes local in-memory JSON data. This is ideal for offline demonstrations.
                </p>
              </div>
              <button 
                onClick={() => setUseMock(!useMock)}
                className={`px-4 py-2 rounded-md text-xs font-bold transition-colors ${useMock ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}
              >
                {useMock ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
              <MapIcon size={16} /> Geospatial Preferences
            </h2>
            <div className="bg-panel border border-slate-800 rounded-md p-5">
              <h3 className="text-slate-200 font-medium text-sm mb-3">Base Map Render Style</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setMapTheme('dark')}
                  className={`px-4 py-3 rounded border text-xs font-medium flex-1 ${mapTheme === 'dark' ? 'bg-slate-800 border-primary text-slate-200' : 'bg-[#0b0f19] border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                  Tactical Dark (Default)
                </button>
                <button 
                  onClick={() => setMapTheme('satellite')}
                  className={`px-4 py-3 rounded border text-xs font-medium flex-1 ${mapTheme === 'satellite' ? 'bg-slate-800 border-primary text-slate-200' : 'bg-[#0b0f19] border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                  Satellite Hybrid
                </button>
                <button 
                  onClick={() => setMapTheme('light')}
                  className={`px-4 py-3 rounded border text-xs font-medium flex-1 ${mapTheme === 'light' ? 'bg-slate-800 border-primary text-slate-200' : 'bg-[#0b0f19] border-slate-800 text-slate-500 hover:border-slate-700'}`}
                >
                  High Contrast Light
                </button>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
              <Eye size={16} /> Interface Density
            </h2>
            <div className="bg-panel border border-slate-800 rounded-md p-5">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <input type="checkbox" id="density" defaultChecked className="accent-primary w-4 h-4" />
                <label htmlFor="density">Enable dense tabular layouts (Recommended for 1080p+ displays)</label>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300 mt-3">
                <input type="checkbox" id="animations" className="accent-primary w-4 h-4" />
                <label htmlFor="animations">Reduce motion and remove pulse animations</label>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
              <Shield size={16} /> Audit Logging
            </h2>
            <div className="bg-panel border border-slate-800 rounded-md p-5">
              <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                Your actions are currently being logged under Analyst ID <strong>A-14</strong>. Copilot queries, database extractions, and dossier generations are subject to weekly automated audits.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
