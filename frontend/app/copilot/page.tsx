'use client';

import React, { useState } from 'react';
import { api } from '@/lib/api';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import { Terminal, Send, Server, Database } from 'lucide-react';

export default function CopilotPage() {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', text: 'SodhaneGPT Intelligence Copilot initialized. I have full read access to the Catalyst Data Store, spatial coordinates, and entity networks. How can I assist your investigation?' }
  ]);
  const [loading, setLoading] = useState(false);

  const predefinedChips = [
    "Summarize recent anomalies",
    "Show repeat offenders in Mysore",
    "Compare crime rates in Bangalore vs Mysore",
    "Explain the logic behind the recent hotspot"
  ];

  const handleSubmit = async (q: string) => {
    if (!q.trim()) return;
    const newMsgs = [...messages, { role: 'user', text: q }];
    setMessages(newMsgs);
    setQuery('');
    setLoading(true);

    try {
      const res = await api.askCopilot(q);
      if (res?.answer) {
        setMessages([...newMsgs, { role: 'assistant', text: res.answer, sources: res.sources }]);
      }
    } catch (e) {
      setMessages([...newMsgs, { role: 'assistant', text: 'Error connecting to intelligence backend.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#0b0f19]">
      <GlobalFilterBar 
        title="Intelligence Copilot" 
        subtitle="Natural language query engine powered by deterministic RAG."
      />
      
      <div className="flex-grow flex flex-col max-w-5xl mx-auto w-full border-x border-slate-800 bg-panel shadow-sm">
        
        {/* Predefined Chips */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center mr-2"><Terminal size={12} className="mr-1"/> Quick Queries</span>
          {predefinedChips.map((chip, idx) => (
            <button 
              key={idx}
              onClick={() => handleSubmit(chip)}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-md p-4 text-sm shadow-sm ${
                m.role === 'user' 
                  ? 'bg-slate-800 text-slate-200 border border-slate-700 rounded-br-none' 
                  : 'bg-[#0b0f19] text-slate-300 border border-slate-800 rounded-bl-none'
              }`}>
                {m.role === 'assistant' && (
                  <div className="text-[10px] font-bold text-primary uppercase mb-3 tracking-wider flex items-center gap-2 border-b border-slate-800/50 pb-2">
                    <Server size={12} /> System Response
                  </div>
                )}
                <div className="leading-relaxed">{m.text}</div>
                {m.sources && (
                  <div className="mt-4 pt-3 border-t border-slate-800/50">
                    <div className="text-[9px] text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1"><Database size={10}/> Verified Sources</div>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((src: string) => (
                        <span key={src} className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-1 rounded text-slate-400 font-mono">{src}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[#0b0f19] border border-slate-800 p-4 rounded-md text-sm text-slate-500 flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{animationDelay: '150ms'}}></span>
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{animationDelay: '300ms'}}></span>
                <span className="ml-2 uppercase text-[10px] tracking-wider text-slate-400">Interrogating Graph Store...</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <form onSubmit={(e) => { e.preventDefault(); handleSubmit(query); }} className="relative max-w-4xl mx-auto">
            <input 
              type="text" 
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="e.g., Why did the anomaly engine trigger a spike in Mysore?"
              className="w-full bg-[#0b0f19] border border-slate-700 text-slate-200 text-sm pl-4 pr-12 py-3 rounded-md focus:outline-none focus:border-primary/50 shadow-inner"
            />
            <button 
              type="submit" 
              disabled={loading || !query.trim()}
              className="absolute right-2 top-2 p-1.5 bg-primary hover:bg-primary-dark disabled:bg-slate-800 disabled:text-slate-500 text-white rounded transition-colors"
            >
              <Send size={16} />
            </button>
          </form>
          <div className="text-center text-[9px] text-slate-500 mt-3 uppercase tracking-widest">
            Queries are logged and subject to audit. Output generated deterministically from verified sources.
          </div>
        </div>
      </div>
    </div>
  );
}
