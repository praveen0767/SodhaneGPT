'use client';

import React, { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import { api } from '@/lib/api';

export default function NetworkGraph({ initialQuery }: { initialQuery: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [cy, setCy] = useState<cytoscape.Core | null>(null);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);

  const loadNetwork = async (query: string) => {
    if (!containerRef.current) return;
    setIsLoading(true);
    
    const data = await api.getNetwork(query);
    setIsLoading(false);
    
    if (!data) return;
    if (cy) cy.destroy();

    const _cy = cytoscape({
      container: containerRef.current,
      elements: [...data.nodes, ...data.edges],
      style: [
        {
          selector: 'node',
          style: {
            'label': 'data(label)',
            'text-valign': 'bottom',
            'text-margin-y': 6,
            'font-size': '10px',
            'color': '#94a3b8',
            'border-width': 1,
            'border-color': '#1e293b'
          }
        },
        { 
          selector: 'node[type = "suspect"]', 
          style: { 'background-color': '#dc2626', 'shape': 'ellipse', 'width': 24, 'height': 24 } 
        },
        { 
          selector: 'node[type = "victim"]', 
          style: { 'background-color': '#2563eb', 'shape': 'triangle', 'width': 24, 'height': 24 } 
        },
        { 
          selector: 'node[type = "incident"]', 
          style: { 'background-color': '#d97706', 'shape': 'hexagon', 'width': 28, 'height': 28 } 
        },
        {
          selector: 'edge',
          style: {
            'width': 1.5,
            'line-color': '#334155',
            'target-arrow-color': '#334155',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'label': 'data(relation)',
            'font-size': '8px',
            'color': '#64748b',
            'text-rotation': 'autorotate',
            'text-background-opacity': 1,
            'text-background-color': '#0b0f19',
            'text-background-padding': 2
          }
        }
      ],
      layout: { name: 'cose', padding: 50, animate: true, animationDuration: 500 }
    });

    setCy(_cy);
  };

  useEffect(() => {
    loadNetwork(searchQuery);
    return () => { if (cy) cy.destroy(); };
  }, []);

  return (
    <div className="flex flex-col h-full bg-panel border border-slate-800 rounded-lg overflow-hidden shadow-sm relative">
      <div className="absolute top-4 left-4 z-10 flex gap-2 w-full max-w-sm">
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && loadNetwork(searchQuery)}
          placeholder="Entity Ref (e.g. i_004, s_001)" 
          className="bg-[#0b0f19] border border-slate-700 p-2 text-xs rounded text-slate-300 w-full focus:outline-none focus:border-primary/50 shadow-sm" 
        />
        <button 
          onClick={() => loadNetwork(searchQuery)}
          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-3 py-1.5 rounded text-xs font-semibold transition disabled:opacity-50"
          disabled={isLoading}
        >
          {isLoading ? 'Querying...' : 'Extract'}
        </button>
      </div>

      <div className="absolute bottom-4 left-4 bg-slate-900/80 p-3 rounded border border-slate-800 z-10 text-[10px] text-slate-400 shadow-sm backdrop-blur-sm">
        <div className="font-semibold mb-2 text-slate-200 tracking-wider uppercase">Graph Legend</div>
        <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 bg-danger rounded-full inline-block"></span> Suspect Entity</div>
        <div className="flex items-center gap-2 mb-1"><span className="w-2.5 h-2.5 bg-warning inline-block" style={{clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'}}></span> Incident Record</div>
      </div>
      
      <div ref={containerRef} className="w-full h-full bg-[#0b0f19]" />
    </div>
  );
}
