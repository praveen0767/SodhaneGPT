'use client';
import React, { useState } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useRouter } from 'next/navigation';

export default function HotspotMap({ hotspots, initialLat, initialLng, onHotspotSelect }: { hotspots: any[], initialLat: number, initialLng: number, onHotspotSelect?: (id: string) => void }) {
  const router = useRouter();
  const [popupInfo, setPopupInfo] = useState<any | null>(null);
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

  return (
    <div className="flex-grow bg-panel border border-slate-800 rounded-lg overflow-hidden relative shadow-sm">
      {!mapboxToken && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center bg-slate-900/80 backdrop-blur-sm">
          <p className="text-slate-300 font-medium mb-2">Geospatial Engine Ready</p>
          <p className="text-xs text-slate-500 max-w-sm">
            Mapbox token missing from environment. Rendered in fallback mode. Provide NEXT_PUBLIC_MAPBOX_TOKEN to activate interactive mapping.
          </p>
        </div>
      )}

      <Map
        initialViewState={{ longitude: initialLng, latitude: initialLat, zoom: 11 }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={mapboxToken}
      >
        <NavigationControl position="top-right" />
        
        {hotspots.map((hotspot) => (
          <Marker
            key={hotspot.id}
            longitude={hotspot.longitude}
            latitude={hotspot.latitude}
            anchor="bottom"
            onClick={e => {
              e.originalEvent.stopPropagation();
              setPopupInfo(hotspot);
            }}
          >
            <div className="relative flex items-center justify-center cursor-pointer">
              <div className="absolute w-8 h-8 bg-danger/20 rounded-full animate-ping"></div>
              <div className="relative w-4 h-4 bg-danger border-2 border-white rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            </div>
          </Marker>
        ))}

        {popupInfo && (
          <Popup
            anchor="bottom"
            longitude={Number(popupInfo.longitude)}
            latitude={Number(popupInfo.latitude)}
            onClose={() => setPopupInfo(null)}
            className="z-50"
            closeButton={false}
          >
            <div className="p-4 w-56 bg-panel text-slate-200 rounded shadow-xl border border-slate-700">
              <div className="flex justify-between items-start mb-3 border-b border-slate-700 pb-2">
                <h3 className="font-semibold text-sm uppercase tracking-wide">Cluster {popupInfo.id.split('_')[1]}</h3>
                <button onClick={() => setPopupInfo(null)} className="text-slate-500 hover:text-slate-300">&times;</button>
              </div>
              <div className="space-y-1 mb-4">
                <div className="flex justify-between text-xs"><span className="text-slate-400">Primary MO:</span> <span className="font-medium text-slate-100">{popupInfo.topCrimeType}</span></div>
                <div className="flex justify-between text-xs"><span className="text-slate-400">Risk Score:</span> <span className="font-bold text-danger">{popupInfo.riskScore}</span></div>
              </div>
              <button 
                onClick={() => {
                  if (onHotspotSelect) {
                    onHotspotSelect(popupInfo.id);
                  } else {
                    router.push(`/incidents?hotspotId=${popupInfo.id}`);
                  }
                }}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 px-3 py-1.5 rounded text-xs font-semibold transition-colors mt-4"
              >
                Isolate Incidents &rarr;
              </button>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
}
