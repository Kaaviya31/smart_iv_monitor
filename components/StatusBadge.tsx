
import React from 'react';
import { DeviceStatus } from '../types';

interface StatusBadgeProps {
  status: DeviceStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStyles = () => {
    switch (status) {
      case DeviceStatus.NORMAL:
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case DeviceStatus.LOW:
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case DeviceStatus.CRITICAL:
        return 'bg-rose-100 text-rose-700 border-rose-200 animate-pulse';
      case DeviceStatus.CLAMPED:
        return 'bg-slate-100 text-slate-700 border-slate-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getStyles()}`}>
      {status}
    </span>
  );
};
