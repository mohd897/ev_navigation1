import React from 'react';
import { Star, Zap, Clock, DollarSign, Navigation } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BestChargingOption = () => {
  const { vehicle, setActiveRoute, userLocation, tripPlan } = useAppContext();
  
  // Dynamic charger suggestion based on trip planner or default nearby
  const bestCharger = tripPlan?.stops > 0 ? {
    id: 3, name: 'SuperCharger Plaza C', distance: '4.2 km', power: '250kW', cost: '$0.40/kWh', rating: 4.9, timeToCharge: '20 min', lat: userLocation.lat + 0.025, lng: userLocation.lng - 0.015
  } : {
    id: 1, name: 'VoltCharge Fast Station A', distance: '2.1 km', power: '150kW', cost: '$0.35/kWh', rating: 4.8, timeToCharge: vehicle?.type === 'bike' ? '25 min' : '45 min', lat: userLocation.lat + 0.015, lng: userLocation.lng + 0.02
  };

  return (
    <div className="glass-panel p-5 relative overflow-hidden group">
      {/* Background glow effect */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary rounded-full opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Zap size={16} className="text-primary" />
          <h3 className="font-bold text-[14px] text-white tracking-wide">
            {tripPlan?.stops > 0 ? "Trip Route Stop" : "Suggested Stop"}
          </h3>
        </div>
        <div className="text-[10px] text-primary bg-primary bg-opacity-20 px-2 py-[2px] rounded-full font-semibold uppercase tracking-wider">
          {tripPlan?.stops > 0 ? "Required" : "Optimal"}
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-dark bg-opacity-40 rounded-xl p-4 transition-colors">
        <div className="flex justify-between items-start mb-3">
          <h4 className="font-bold text-white text-[13px]">{bestCharger.name}</h4>
          <span className="flex items-center text-[10px] font-bold text-warning">
            <Star size={10} fill="currentColor" className="mr-0.5"/> {bestCharger.rating}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] text-text-muted uppercase tracking-wider">Distance</span>
            <span className="flex items-center text-xs text-white font-semibold"><Navigation size={10} className="mr-1 text-accent" /> {bestCharger.distance}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] text-text-muted uppercase tracking-wider">Power</span>
            <span className="flex items-center text-xs text-white font-semibold"><Zap size={10} className="mr-1 text-warning" /> {bestCharger.power}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] text-text-muted uppercase tracking-wider">Est. Time</span>
            <span className="flex items-center text-xs text-white font-semibold"><Clock size={10} className="mr-1 text-primary" /> +{bestCharger.timeToCharge}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] text-text-muted uppercase tracking-wider">Rate</span>
            <span className="flex items-center text-xs text-white font-semibold"><DollarSign size={10} className="mr-1 text-text-main" /> {bestCharger.cost}</span>
          </div>
        </div>

        <button 
          className="w-full btn btn-primary text-xs py-2 shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)] hover:shadow-[0_0_25px_rgba(var(--primary-rgb),0.5)]"
          onClick={() => {
            if (setActiveRoute && userLocation) {
               setActiveRoute(bestCharger);
            }
          }}
        >
          Route to Station
        </button>
      </div>
    </div>
  );
};

export default BestChargingOption;
