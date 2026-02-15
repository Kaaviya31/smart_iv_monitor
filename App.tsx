import React, { useState, useEffect, useCallback } from 'react';
import { DeviceStatus, IVDevice, ViewState } from './types';
import { INITIAL_DEVICES } from './constants';
import { Header } from './components/Header';
import { DeviceCard } from './components/DeviceCard';
import { DeviceDetail } from './components/DeviceDetail';
import { showPushNotification } from './services/notificationService';

const App: React.FC = () => {
  const [devices, setDevices] = useState<IVDevice[]>(INITIAL_DEVICES);
  const [activeTab, setActiveTab] = useState<ViewState>('dashboard');
  const [selectedDevice, setSelectedDevice] = useState<IVDevice | null>(null);
  const [notifications, setNotifications] = useState<{id: number, text: string, type: 'critical' | 'warning'}[]>([]);

  // Simulate real-time updates from ESP32 devices
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prevDevices => 
        prevDevices.map(device => {
          // Normal logic for simulation
          let newVolume = device.currentVolumeMl;
          let newStatus = device.status;

          // Don't decrease if clamped
          if (device.status !== DeviceStatus.CLAMPED) {
            // Decrease by 1-3ml
            newVolume = Math.max(0, newVolume - Math.floor(Math.random() * 3));
          }

          const percentage = Math.round((newVolume / device.totalVolumeMl) * 100);

          // Status auto-update based on level
          if (device.status !== DeviceStatus.CLAMPED) {
            if (percentage <= 5) newStatus = DeviceStatus.CRITICAL;
            else if (percentage <= 20) newStatus = DeviceStatus.LOW;
            else newStatus = DeviceStatus.NORMAL;
          }

          // Trigger notifications for critical events
          if (newStatus === DeviceStatus.CRITICAL && device.status !== DeviceStatus.CRITICAL) {
             const msg = `Bed ${device.bedNumber} is CRITICAL (${percentage}% remaining)`;
             setNotifications(prev => [{ id: Date.now(), text: msg, type: 'critical' }, ...prev].slice(0, 5));
             showPushNotification("Critical IV Alert", msg);
          }
          if (newStatus === DeviceStatus.CLAMPED && device.status !== DeviceStatus.CLAMPED) {
             const msg = `Bed ${device.bedNumber} clamp activated!`;
             setNotifications(prev => [{ id: Date.now(), text: msg, type: 'warning' }, ...prev].slice(0, 5));
             showPushNotification("Clamp Alert", msg);
          }

          // Update history for the chart
          const newHistory = [...device.history.slice(1), { time: 'Now', level: percentage }];

          return {
            ...device,
            currentVolumeMl: newVolume,
            percentage,
            status: newStatus,
            lastUpdated: new Date(),
            history: newHistory
          };
        })
      );
    }, 5000); // Update every 5 seconds for visual demo

    return () => clearInterval(interval);
  }, []);

  const handleDeviceClick = (device: IVDevice) => {
    setSelectedDevice(device);
  };

  const alertCount = devices.filter(d => d.status === DeviceStatus.CRITICAL || d.status === DeviceStatus.LOW).length;

  const renderDashboard = () => (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold text-slate-800">Live Monitors</h2>
        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full text-xs font-bold">
           <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
           CONNECTED ({devices.length})
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {devices.map(device => (
          <DeviceCard 
            key={device.id} 
            device={device} 
            onClick={() => handleDeviceClick(device)} 
          />
        ))}
      </div>

      <button className="w-full py-4 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center gap-1 text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all mt-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span className="text-xs font-bold">Pair New ESP32 Device</span>
      </button>
    </div>
  );

  const renderAlerts = () => (
    <div className="p-4 space-y-4 pb-24">
      <h2 className="text-lg font-bold text-slate-800 mb-2">Recent Alerts</h2>
      {notifications.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl text-center border border-slate-200">
           <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
           </div>
           <p className="text-slate-500 font-medium">No alerts for current shift.</p>
        </div>
      ) : (
        notifications.map(n => (
          <div 
            key={n.id} 
            className={`p-4 rounded-2xl border flex items-start gap-3 shadow-sm ${
              n.type === 'critical' ? 'bg-rose-50 border-rose-100' : 'bg-amber-50 border-amber-100'
            }`}
          >
            <div className={`p-2 rounded-xl shrink-0 ${n.type === 'critical' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <p className={`font-bold text-sm ${n.type === 'critical' ? 'text-rose-800' : 'text-amber-800'}`}>
                {n.type.toUpperCase()}
              </p>
              <p className="text-sm text-slate-600 font-medium">{n.text}</p>
              <p className="text-[10px] text-slate-400 mt-1">{new Date(n.id).toLocaleTimeString()}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-50 relative flex flex-col border-x border-slate-200">
      <Header alertCount={alertCount} />
      
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'dashboard' ? renderDashboard() : renderAlerts()}
      </main>

      {/* Detail Modal Overlay */}
      {selectedDevice && (
        <DeviceDetail 
          device={selectedDevice} 
          onBack={() => setSelectedDevice(null)} 
        />
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 z-50 w-full max-w-md bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center shadow-2xl">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'dashboard' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <span className="text-[10px] font-bold">Dashboard</span>
        </button>

        <button 
          onClick={() => setActiveTab('alerts')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'alerts' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          <div className="relative">
            {alertCount > 0 && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'alerts' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <span className="text-[10px] font-bold">Alerts</span>
        </button>

        <button className="flex flex-col items-center gap-1 text-slate-400 opacity-50 cursor-not-allowed">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-[10px] font-bold">Settings</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
