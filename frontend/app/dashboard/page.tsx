'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import MetricCard from '@/components/cards/MetricCard';
import TrendChart from '@/components/charts/TrendChart';
import AnomalyList from '@/components/alerts/AnomalyList';
import GlobalFilterBar from '@/components/filters/GlobalFilterBar';

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    api.getDashboardStats().then(res => { if (res) setData(res); });
    api.getAlerts().then(res => { if (res?.data) setAlerts(res.data); });
  }, []);

  return (
    <>
      <GlobalFilterBar 
        title="Intelligence Overview" 
        subtitle="Real-time aggregation of district risk profiles and anomalies."
      />
      
      <div className="flex-grow p-6 overflow-y-auto space-y-6">
        {!data ? (
          <div className="flex h-32 items-center justify-center text-slate-500">
            <div className="animate-pulse flex items-center gap-2 text-xs uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
              Synchronizing intelligence feeds...
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard 
                title="Total Incidents" 
                value={data.totalIncidents.toLocaleString()} 
                trend={`↑ ${data.trendPercentage}% vs baseline`} 
              />
              
              {data.districts && data.districts.slice(0,2).map((d: any) => (
                <MetricCard 
                  key={d.id}
                  title={`${d.name} Risk Level`}
                  value={d.riskScore.toFixed(1)}
                  isAlert={d.riskScore > 80}
                  actionLabel="Isolate District Map"
                  onClick={() => router.push(`/map?districtId=${d.id}`)}
                />
              ))}

              <MetricCard 
                title="Active Anomalies" 
                value={alerts.length} 
                isAlert={alerts.length > 0}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-80">
                <TrendChart data={data.trendData} />
              </div>
              <div className="lg:col-span-1 h-80">
                <AnomalyList alerts={alerts} /> 
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
