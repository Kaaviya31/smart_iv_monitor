
import React from 'react';

export const Header: React.FC<{ alertCount: number }> = ({ alertCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.022.547l-1.5 1.5a2 2 0 00-.528 2h16a2 2 0 00-.528-2l-1.5-1.5zM12 2v4m0 0a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">Smart IV</h1>
          <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Hospital Monitor System</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        {alertCount > 0 && (
          <div className="relative">
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold border-2 border-white">
              {alertCount}
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        )}
        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
           <span className="text-slate-600 text-xs font-bold">NS</span>
        </div>
      </div>
    </header>
  );
};
