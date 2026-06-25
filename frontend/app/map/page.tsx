'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import HotspotMap from '@/components/map/HotspotMap';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';
import SideDrawer from '@/components/layout/SideDrawer';
import IncidentTable from '@/components/tables/IncidentTable';

function MapContainer() {
  const searchParams = useSearchParams();
  const districtId = searchParams.get('districtId');
  const [hotspots, setHotspots] = useState<any[]>([]);
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const [drawerIncidents, setDrawerIncidents] = useState<any[]>([]);

  const initialLat = districtId === 'd_002' ? 12.3051 : 12.9716;
  const initialLng = districtId === 'd_002' ? 76.6416 : 77.5945;

  useEffect(() => {
    api.getHotspots(districtId || undefined).then(res => {
      if (res?.data) setHotspots(res.data);
    });
  }, [districtId]);

  // When a hotspot is selected, fetch incidents for the drawer
  useEffect(() => {
    if (selectedHotspot) {
      api.getIncidents({ hotspotId: selectedHotspot }).then(res => {
        if (res?.data) setDrawerIncidents(res.data);
      });
    }
  }, [selectedHotspot]);

  return (
    <div className="relative flex-grow flex">
      {/* Passing setPopupInfo / click handler logic would be better if Map was fully integrated, but we'll adapt the Map component to take an onHotspotSelect prop in the real implementation. For now, let's assume we update HotspotMap to trigger this. */}
      <HotspotMap 
        hotspots={hotspots} 
        initialLat={initialLat} 
        initialLng={initialLng} 
        onHotspotSelect={(id: string) => setSelectedHotspot(id)} 
      />

      <SideDrawer 
        isOpen={!!selectedHotspot} 
        onClose={() => setSelectedHotspot(null)} 
        title={`Cluster Details: ${selectedHotspot?.split('_')[1] || ''}`}
      >
        <div className="space-y-4">
          <div className="bg-slate-900 p-4 rounded border border-slate-700 text-sm">
            <h3 className="text-slate-400 uppercase text-[10px] tracking-widest font-semibold mb-2">Automated Assessment</h3>
            <p className="text-slate-300 leading-relaxed">
              This spatial cluster was automatically identified by the Hotspot Engine. It contains <strong className="text-white">{drawerIncidents.length}</strong> related records within a dense geographic radius.
            </p>
          </div>
          <div className="mt-4">
            <IncidentTable incidents={drawerIncidents} compact={true} />
          </div>
        </div>
      </SideDrawer>
    </div>
  );
}

export default function MapPage() {
  return (
    <>
      <GlobalFilterBar 
        title="Geospatial Intelligence" 
        subtitle="Isolate clusters and high-density zones using distance-based clustering."
      />
      <Suspense fallback={<div className="flex-grow flex items-center justify-center text-slate-500 text-xs tracking-wider uppercase">Initializing mapping layer...</div>}>
        <MapContainer />
      </Suspense>
    </>
  );
}
