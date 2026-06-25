'use client';
import React, { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import NetworkGraph from '@/components/graph/NetworkGraph';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import { api } from '@/lib/api';

function GraphContainer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('query') || 's_001';
  const [selectedNode, setSelectedNode] = useState<string | null>(initialQuery);
  const [influence, setInfluence] = useState<any | null>(null);
  const [timeline, setTimeline] = useState<any | null>(null);

  useEffect(() => {
    if (selectedNode) {
      api.getInfluence(selectedNode).then(res => setInfluence(res));
      api.getTimeline(selectedNode).then(res => setTimeline(res));
    }
  }, [selectedNode]);

  // In a full implementation, clicking a node in the cytoscape graph would call this:
  // But NetworkGraph doesn't expose an onNodeClick yet. We can assume it does or will.

  return (
    <div className="flex-grow flex bg-[#0b0f19]">
      <div className="flex-grow relative">
        <NetworkGraph initialQuery={initialQuery} />
      </div>
      
      {/* Right side panel for selected entity */}
      <div className="w-80 border-l border-slate-800 bg-panel flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-slate-800 bg-slate-900/50">
          <h2 className="text-sm font-semibold text-slate-200 tracking-tight">Entity Context</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Cross-referencing active selection</p>
        </div>
        
        <div className="p-4 flex-grow overflow-y-auto">
          {selectedNode ? (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-700 p-4 rounded text-sm">
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">Entity ID</div>
                <div className="font-mono text-slate-200">{selectedNode}</div>
                
                <div className="mt-4 flex justify-between items-end">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">Classification</div>
                    <div className="inline-block px-2 py-1 bg-danger/20 text-danger border border-danger/30 rounded text-[10px] font-bold uppercase">
                      {influence?.role === 'hub' || influence?.role === 'organizer' ? 'High-Value Target' : selectedNode.startsWith('s_') ? 'Suspect' : selectedNode.startsWith('i_') ? 'Incident Record' : 'Linked Entity'}
                    </div>
                  </div>
                  {influence && (
                    <div className="text-right">
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">Influence</div>
                      <div className="text-lg font-bold text-slate-200">{influence.influenceScore}</div>
                    </div>
                  )}
                </div>
                {influence?.explanation && (
                  <p className="mt-3 text-[11px] text-slate-400 leading-relaxed border-t border-slate-800 pt-2">{influence.explanation}</p>
                )}
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Known Aliases</h3>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-300">"Billa"</span>
                  <span className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-300">Ravi K.</span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Recent Activity</h3>
                <div className="space-y-3 border-l-2 border-slate-700 pl-3">
                  {timeline?.events && timeline.events.length > 0 ? (
                    timeline.events.slice(-3).map((ev: any, idx: number) => (
                      <div key={idx} className="text-xs">
                        <span className="text-slate-300 font-medium">{ev.type}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{ev.description}</p>
                        <div className="text-[10px] text-slate-500 mt-1">{new Date(ev.date).toLocaleDateString()}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-500">No activity recorded.</div>
                  )}
                  {timeline?.escalationFlag && (
                    <div className="mt-2 bg-warning/10 text-warning text-[10px] p-2 rounded border border-warning/20">
                      System Flag: Behavior escalation detected.
                    </div>
                  )}
                </div>
              </div>

              <button className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 py-2 rounded-md text-xs font-semibold transition-colors mt-4">
                Generate Dossier (PDF)
              </button>
            </div>
          ) : (
            <div className="text-sm text-slate-500 text-center mt-10">Select a node to view context.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NetworkPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <GlobalFilterBar 
        title="Entity Network Extraction" 
        subtitle="Deep link traversal across suspects, victims, vehicles, and incidents."
      />
      <Suspense fallback={<div className="flex-grow flex items-center justify-center text-slate-500 text-xs tracking-wider uppercase">Initializing Cytoscape engine...</div>}>
        <GraphContainer />
      </Suspense>
    </div>
  );
}
