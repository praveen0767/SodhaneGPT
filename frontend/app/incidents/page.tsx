'use client';
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import IncidentTable from '@/components/tables/IncidentTable';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import SideDrawer from '@/components/layout/SideDrawer';
import { Search } from 'lucide-react';

function IncidentsContainer() {
  const searchParams = useSearchParams();
  const districtId = searchParams.get('districtId');
  const hotspotId = searchParams.get('hotspotId');
  const router = useRouter();
  
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState<any | null>(null);
  const [dnaMatches, setDnaMatches] = useState<any | null>(null);
  const [criminology, setCriminology] = useState<any | null>(null);

  useEffect(() => {
    setLoading(true);
    api.getIncidents({ districtId: districtId || undefined, hotspotId: hotspotId || undefined }).then(res => {
      if (res?.data) setIncidents(res.data);
      setLoading(false);
    });
  }, [districtId, hotspotId]);

  useEffect(() => {
    if (selectedIncident) {
      setDnaMatches(null);
      setCriminology(null);
      api.getCrimeDNA(selectedIncident.id).then(res => setDnaMatches(res));
      api.getCriminology(selectedIncident.id).then(res => setCriminology(res));
    }
  }, [selectedIncident]);

  return (
    <>
      <div className="p-6">
        <div className="flex justify-between items-end mb-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="Search by MO, Classification, or Ref ID..." 
              className="w-full bg-panel border border-slate-700 pl-10 pr-4 py-2 text-sm rounded-md text-slate-200 focus:outline-none focus:border-primary/50 shadow-sm"
            />
          </div>
          <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md shadow-sm border border-blue-600 text-sm font-medium transition whitespace-nowrap">
            + Log New Record
          </button>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center text-slate-500">
            <div className="animate-pulse flex items-center gap-2 text-xs tracking-wider uppercase">
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
              Querying entity resolution store...
            </div>
          </div>
        ) : (
          <IncidentTable 
            incidents={incidents} 
            hotspotId={hotspotId} 
            onRowClick={(id) => setSelectedIncident(incidents.find(i => i.id === id))}
          />
        )}
      </div>

      <SideDrawer 
        isOpen={!!selectedIncident}
        onClose={() => setSelectedIncident(null)}
        title={`Incident Record: ${selectedIncident?.id}`}
      >
        {selectedIncident && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-700 p-4 rounded-md">
              <div className="flex justify-between items-start mb-2">
                <div className="text-sm font-medium text-slate-200">{selectedIncident.title}</div>
                <div className="px-2 py-0.5 bg-danger/20 text-danger border border-danger/30 rounded text-[10px] font-bold uppercase">
                  L{selectedIncident.severity} Risk
                </div>
              </div>
              <div className="text-xs text-slate-400 mb-4">{selectedIncident.date}</div>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block mb-1 uppercase tracking-widest text-[9px]">Primary MO</span>
                  <span className="text-slate-300">{selectedIncident.crimeType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block mb-1 uppercase tracking-widest text-[9px]">Coordinates</span>
                  <span className="text-slate-300 font-mono">{selectedIncident.latitude.toFixed(4)}, {selectedIncident.longitude.toFixed(4)}</span>
                </div>
              </div>

              {criminology && (
                <div className="bg-[#0b0f19] border border-primary/20 rounded p-4 text-xs">
                  <h4 className="text-[10px] text-primary uppercase tracking-widest font-bold mb-2">Automated Criminology Brief</h4>
                  <p className="text-slate-300 leading-relaxed mb-3">{criminology.narrative}</p>
                  
                  <div className="flex gap-2">
                    {criminology.repeatVictimization.isRepeat && (
                      <span className="px-2 py-1 bg-danger/20 text-danger border border-danger/30 rounded text-[9px] font-bold uppercase">Repeat Contagion</span>
                    )}
                    {criminology.routineActivity.guardianCoverage < 40 && (
                      <span className="px-2 py-1 bg-warning/20 text-warning border border-warning/30 rounded text-[9px] font-bold uppercase">Low Guardianship</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => router.push(`/network?query=${selectedIncident.id}`)}
                className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 py-2.5 rounded-md text-sm font-medium transition-colors"
              >
                Extract Network Graph
              </button>
            </div>

            {dnaMatches && dnaMatches.similarityMatches && dnaMatches.similarityMatches.length > 0 && (
              <div className="mt-6 border-t border-slate-800 pt-6">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  CrimeDNA Pattern Matches
                </h3>
                <div className="space-y-3">
                  {dnaMatches.similarityMatches.map((match: any, idx: number) => (
                    <div key={idx} className="bg-panel border border-slate-700 rounded p-3 cursor-pointer hover:border-primary/50 transition-colors" onClick={() => setSelectedIncident(match.incident)}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-200">{match.incident.id} - {match.incident.crimeType}</span>
                        <span className="text-xs font-bold text-primary">{(match.score * 100).toFixed(0)}% Match</span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{match.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </>
  );
}

export default function IncidentsPage() {
  return (
    <>
      <GlobalFilterBar 
        title="Master Incident Log" 
        subtitle="Cross-jurisdiction records and raw entity metadata."
      />
      <Suspense fallback={<div className="flex-grow flex items-center justify-center text-slate-500 text-xs tracking-wider uppercase">Initializing grid...</div>}>
        <div className="flex-grow overflow-y-auto">
          <IncidentsContainer />
        </div>
      </Suspense>
    </>
  );
}
