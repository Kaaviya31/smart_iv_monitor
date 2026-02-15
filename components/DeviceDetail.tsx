
import React from 'react';
import { IVDevice } from '../types';
import { StatusBadge } from './StatusBadge';
import { FluidProgress } from './FluidProgress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DeviceDetailProps {
  device: IVDevice;
  onBack: () => void;
}

export const DeviceDetail: React.FC<DeviceDetailProps> = ({ device, onBack }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-slate-50 overflow-y-auto flex flex-col">
      <div className="bg-white border-b border-slate-200 px-4 py-4 flex items-center gap-4 sticky top-0 z-[70]">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 className="text-lg font-bold text-slate-800">Bed {device.bedNumber} - Detailed Stats</h2>
      </div>

      <div className="p-4 space-y-6 flex-1 max-w-2xl mx-auto w-full">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Patient</p>
              <h3 className="text-xl font-bold text-slate-800">{device.patientName}</h3>
            </div>
            <StatusBadge status={device.status} />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Current Level</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-slate-800">{device.currentVolumeMl}</span>
                <span className="text-sm font-bold text-slate-500">ml</span>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Percentage</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-slate-800">{device.percentage}</span>
                <span className="text-sm font-bold text-slate-500">%</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-slate-500">
              <span>Progress</span>
              <span>{device.currentVolumeMl} / {device.totalVolumeMl} ml</span>
            </div>
            <FluidProgress percentage={device.percentage} status={device.status} />
          </div>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <div className="w-1.5 h-4 bg-blue-500 rounded-full"></div>
            Fluid Consumption Trend
          </h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={device.history}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" hide />
                <YAxis hide domain={[0, 110]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="level" 
                  stroke="#2563eb" 
                  strokeWidth={3} 
                  dot={{ fill: '#2563eb', strokeWidth: 2, r: 4, stroke: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-2 italic">Real-time data streaming from ESP32 Node: {device.id}</p>
        </section>

        <section className="grid grid-cols-1 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
             <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700">Device Diagnostic</span>
             </div>
             <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">HEALTHY</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center">
             <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 117.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.257-3.905 14.162 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-slate-700">WiFi Signal Strength</span>
             </div>
             <span className="text-xs font-bold text-slate-600">Excellent</span>
          </div>
        </section>
      </div>

      <div className="p-4 bg-white border-t border-slate-200 sticky bottom-0">
        <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-all">
          MARK AS CHECKED
        </button>
      </div>
    </div>
  );
};
