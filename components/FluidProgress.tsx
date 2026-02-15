
import React from 'react';

interface FluidProgressProps {
  percentage: number;
  status: string;
}

export const FluidProgress: React.FC<FluidProgressProps> = ({ percentage, status }) => {
  const getColor = () => {
    if (status === 'Critical') return 'bg-rose-500';
    if (status === 'Low') return 'bg-amber-500';
    if (status === 'Clamped') return 'bg-slate-400';
    return 'bg-emerald-500';
  };

  return (
    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200">
      <div 
        className={`h-full transition-all duration-1000 ease-out ${getColor()}`}
        style={{ width: `${Math.max(2, percentage)}%` }}
      />
    </div>
  );
};
