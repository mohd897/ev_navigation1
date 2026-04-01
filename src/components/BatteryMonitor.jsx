import React, { useState, useEffect } from 'react';
import { Battery, BatteryMedium, BatteryLow, BatteryWarning, TrendingDown, Activity, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Smart Notification System (Toast)
const ToastAlerts = ({ alerts }) => {
  return (
    <div className="toast-container">
      {alerts.map((alert, index) => (
        <div key={index} className={`toast ${alert.type} fade-in-up`}>
          {alert.type === 'danger' && <AlertTriangle size={24} color="var(--danger)" />}
          {alert.type === 'warning' && <BatteryLow size={24} color="var(--warning)" />}
          {alert.type === 'info' && <Activity size={24} color="var(--accent)" />}
          <div>
            <h4 style={{ margin: 0, fontSize: '0.9rem' }}>{alert.title}</h4>
            <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const BatteryMonitor = () => {
  const { vehicle, setVehicle, setEcoScore } = useAppContext();
  const [alerts, setAlerts] = useState([]);
  const [lastAlertThreshold, setLastAlertThreshold] = useState(
    Math.floor((vehicle?.currentCharge || 0) / 10) * 10
  );

  // Add random traffic alerts for real-time feel
  useEffect(() => {
    const trafficTimer = setTimeout(() => {
      addAlert('info', 'Traffic Update', 'Heavy traffic ahead. Range efficiency may drop by 5%.');
      setEcoScore(prev => Math.max(0, prev - 2));
    }, 15000);

    return () => clearTimeout(trafficTimer);
  }, []);

  // Simulate Battery Drop (1% every 4s for real-time feel)
  useEffect(() => {
    if (!vehicle) return;

    const interval = setInterval(() => {
      setVehicle((prev) => {
        if (prev.currentCharge <= 0) return prev;
        const newCharge = Math.max(0, prev.currentCharge - 1);
        return { ...prev, currentCharge: newCharge };
      });
    }, 4000); 

    return () => clearInterval(interval);
  }, [vehicle?.currentCharge]);

  // Smart Context-Aware Thresholds
  useEffect(() => {
    if (!vehicle) return;

    const currentDropValue = vehicle.currentCharge;
    const currentThreshold = Math.floor(currentDropValue / 10) * 10;

    if (currentThreshold < lastAlertThreshold && currentDropValue <= lastAlertThreshold) {
      const nearestDist = (Math.random() * 3 + 1).toFixed(1);
      addAlert(
        currentDropValue <= 20 ? 'danger' : 'warning',
        `Battery Drop Alert: ${currentDropValue}%`,
        `Battery dropped to ${currentDropValue}%. Nearest available charger is ${nearestDist} km away.`
      );
      setLastAlertThreshold(currentThreshold);
    }
  }, [vehicle?.currentCharge, lastAlertThreshold]);

  const addAlert = (type, title, message) => {
    const id = Date.now();
    setAlerts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setAlerts(prev => prev.filter(alert => alert.id !== id));
    }, 6000);
  };

  if (!vehicle) return null;

  const getBatteryColor = (charge) => {
    if (charge > 50) return 'var(--primary)';
    if (charge > 20) return 'var(--warning)';
    return 'var(--danger)';
  };

  const estimatedDistance = (vehicle.maxRange * (vehicle.currentCharge / 100)).toFixed(1);

  return (
    <>
      <ToastAlerts alerts={alerts} />
      
      <div className={`glass-panel p-6 ${vehicle.currentCharge <= 20 ? 'battery-low-alert border-danger' : ''}`}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-semibold text-text-muted mb-1">Battery Insights</h3>
            <p className="text-sm text-text-muted">{vehicle.brand} ({vehicle.type})</p>
          </div>
          <div className="w-16 h-16 rounded-full flex-center bg-dark bg-opacity-50 border border-glass">
            {vehicle.currentCharge > 50 ? <Battery size={32} color={getBatteryColor(vehicle.currentCharge)} /> : 
             vehicle.currentCharge > 20 ? <BatteryMedium size={32} color={getBatteryColor(vehicle.currentCharge)} /> : 
             <BatteryWarning size={32} color={getBatteryColor(vehicle.currentCharge)} />}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-dark bg-opacity-40 p-4 rounded-xl border border-glass">
            <p className="text-sm text-text-muted mb-1">Live Charge</p>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold font-heading" style={{ color: getBatteryColor(vehicle.currentCharge) }}>
                {vehicle.currentCharge}%
              </span>
            </div>
          </div>
          <div className="bg-dark bg-opacity-40 p-4 rounded-xl border border-glass">
            <p className="text-sm text-text-muted mb-1">Remaining Range</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold font-heading text-text-main">
                {estimatedDistance}
              </span>
              <span className="text-sm text-text-muted mb-1">km</span>
            </div>
          </div>
        </div>

        <div className="h-3 bg-glass rounded-full overflow-hidden mb-6 relative">
          <div 
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ 
              width: `${vehicle.currentCharge}%`, 
              backgroundColor: getBatteryColor(vehicle.currentCharge),
              boxShadow: `0 0 15px ${getBatteryColor(vehicle.currentCharge)}`
            }} 
          />
        </div>

        {/* Battery Health & Trends insight */}
        <div className="flex justify-between items-center text-sm border-t border-glass pt-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} color="var(--primary)" />
            <span className="text-text-muted">Health:</span>
            <span className="font-semibold text-primary">98% (Optimal)</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingDown size={16} color="var(--accent)" />
            <span className="text-text-muted">Usage Trend:</span>
            <span className="font-semibold text-accent">-14 kWh/100km</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default BatteryMonitor;
