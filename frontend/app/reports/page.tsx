'use client';
import React, { useEffect, useState } from 'react';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import { api } from '@/lib/api';
import { FileText, Download, AlertTriangle, TrendingUp, Users } from 'lucide-react';

export default function ReportsPage() {
  const [report, setReport] = useState<any>(null);
  const [briefs, setBriefs] = useState<any[]>([]);
  const [socioContexts, setSocioContexts] = useState<any[]>([]);

  useEffect(() => {
    api.getWeeklyReport().then(res => {
      if (res?.data) setReport(res.data);
    });

    // Fetch briefs for known demo districts
    Promise.all([
      api.getDistrictBrief('d_001'),
      api.getDistrictBrief('d_002')
    ]).then(results => {
      setBriefs(results.filter(Boolean));
    });

    // Fetch socio contexts
    Promise.all([
      api.getSocioContext('d_001'),
      api.getSocioContext('d_002')
    ]).then(results => {
      setSocioContexts(results.filter(Boolean));
    });
  }, []);

  if (!report) return <div className="p-10 text-slate-500 uppercase tracking-widest text-xs flex justify-center">Generating Intelligence Briefing...</div>;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#0b0f19]">
      <GlobalFilterBar 
        title="Executive Intelligence Briefings" 
        subtitle="Automated weekly summaries of district risk and anomaly patterns."
        rightElement={
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-md border border-slate-700 text-xs font-semibold transition-colors">
            <Download size={14} /> Export PDF
          </button>
        }
      />
      
      <div className="flex-grow overflow-y-auto p-6 lg:p-10">
        <div className="max-w-5xl mx-auto bg-panel border border-slate-800 shadow-xl">
          
          {/* Report Header */}
          <div className="p-8 border-b border-slate-800 bg-slate-900/50">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-light text-slate-100 tracking-tight">{report.title}</h1>
                <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed">{report.summary}</p>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Generated At</div>
                <div className="text-sm font-mono text-slate-300">{new Date(report.generatedAt).toLocaleString()}</div>
                <div className="mt-2 inline-block px-2 py-1 bg-slate-800 text-slate-300 border border-slate-700 rounded text-[10px] font-bold uppercase">
                  CONFIDENTIAL - TLP:AMBER
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-10">
            
            {/* System Highlights */}
            <section>
              <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4">
                <AlertTriangle size={16} className="text-warning" /> Critical Intelligence Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.highlights.map((hl: string, idx: number) => (
                  <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded text-sm text-slate-300 border-l-2 border-l-warning">
                    {hl}
                  </div>
                ))}
              </div>
            </section>

            {/* District Intelligence Briefs */}
            <section>
              <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4">
                <TrendingUp size={16} className="text-primary" /> District Risk Briefings
              </h2>
              <div className="space-y-6">
                {briefs.map((brief, idx) => (
                  <div key={idx} className="border border-slate-700 rounded overflow-hidden">
                    <div className="bg-slate-800/50 p-4 border-b border-slate-700 flex justify-between items-center">
                      <h3 className="font-semibold text-slate-200">District: {brief.districtId}</h3>
                      <div className="flex items-center gap-4">
                        <div className="text-xs text-slate-400">Trend: <span className={brief.trend.includes('+') ? 'text-danger font-bold' : 'text-slate-200'}>{brief.trend}</span></div>
                        <div className="text-xs text-slate-400">Risk Score: <span className="font-bold text-white px-2 py-0.5 bg-danger/20 border border-danger/30 rounded">{brief.riskScore.toFixed(1)}</span></div>
                      </div>
                    </div>
                    <div className="p-4 bg-[#0b0f19] grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Automated Explanation</h4>
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">{brief.explanation}</p>
                        
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Primary Drivers</h4>
                        <ul className="list-disc pl-4 text-xs text-slate-300 space-y-1">
                          {brief.drivers.map((d: string, i: number) => <li key={i}>{d}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1"><Users size={12}/> Socio-Economic Context</h4>
                        <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1 mb-4">
                          {brief.socioSignals.length > 0 ? brief.socioSignals.map((s: string, i: number) => <li key={i}>{s}</li>) : <li>Stable baseline.</li>}
                        </ul>
                        
                        <h4 className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Strategic Recommendations</h4>
                        <ul className="list-disc pl-4 text-xs text-slate-300 space-y-1">
                          {brief.recommendations.map((r: string, i: number) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {socioContexts.length === 2 && (
              <section>
                <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2 mb-4">
                  <Users size={16} className="text-primary" /> Cross-District Socio-Economic Baseline Comparison
                </h2>
                <div className="p-6 bg-slate-900 border border-slate-800 rounded">
                  <p className="text-sm text-slate-300 leading-relaxed border-l-2 border-primary pl-4 mb-6">
                    Divergence driven primarily by employment metrics. District {socioContexts[1].profile?.unemploymentRate > socioContexts[0].profile?.unemploymentRate ? 'd_002' : 'd_001'} carries a significantly heavier unemployment burden, elevating systemic risk for acquisitive crimes.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {socioContexts.map((ctx, idx) => (
                      <div key={idx} className="bg-[#0b0f19] border border-slate-800 p-4 rounded text-xs">
                        <div className="font-bold text-slate-200 mb-2 border-b border-slate-800 pb-2">District {ctx.profile?.districtId} Profile</div>
                        <div className="space-y-2 text-slate-400">
                          <div className="flex justify-between"><span>Unemployment</span> <span className="font-mono text-slate-200">{ctx.profile?.unemploymentRate}%</span></div>
                          <div className="flex justify-between"><span>Urbanization</span> <span className="font-mono text-slate-200">{ctx.profile?.urbanizationIndex}/100</span></div>
                          <div className="flex justify-between"><span>Commercial Footprint</span> <span className="font-mono uppercase text-slate-200">{ctx.profile?.commercialDensity}</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
