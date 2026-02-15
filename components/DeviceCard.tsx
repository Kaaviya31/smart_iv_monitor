
import React from 'react';
import { IVDevice } from '../types';
import { StatusBadge } from './StatusBadge';
import { FluidProgress } from './FluidProgress';

interface DeviceCardProps {
  device: IVDevice;
  onClick: () => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ device, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 active:scale-[0.98] transition-all cursor-pointer hover:border-blue-300"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold text-slate-800">Bed {device.bedNumber}</span>
            <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded uppercase">{device.id}</span>
          </div>
          <h3 className="text-sm font-medium text-slate-600">{device.patientName}</h3>
        </div>
        <StatusBadge status={device.status} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-800">{device.currentVolumeMl}</span>
            <span className="text-xs font-semibold text-slate-400">ml</span>
          </div>
          <span className="text-sm font-bold text-slate-800">{device.percentage}%</span>
        </div>
        
        <FluidProgress percentage={device.percentage} status={device.status} />
        
        <div className="flex justify-between items-center pt-2 text-[10px] text-slate-400 font-medium">
          <span>{device.totalVolumeMl}ml Bag</span>
          <span>Updated {new Date(device.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
};
