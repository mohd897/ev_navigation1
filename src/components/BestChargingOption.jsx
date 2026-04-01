import React from 'react';
import { Star, Zap, Clock, DollarSign, Navigation } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BestChargingOption = () => {
  const { vehicle, setActiveRoute, userLocation } = useAppContext();
  
  // Mock logic to select the best charger based on distance + speed
  const bestCharger = {
    name: 'VoltCharge Fast Station A',
    distance: '2.1 km',
    power: '150kW',
    cost: '$0.35/kWh',
    rating: 4.8,
    timeToCharge: vehicle?.type === 'bike' ? '25 min' : '45 min'
  };

  return (
    <div className="glass-panel p-6 relative overflow-hidden group">
      {/* Background glow effect */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary rounded-full opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500"></div>

      <div className="flex items-center gap-2 mb-4">
        <div className="bg-primary bg-opacity-20 p-2 rounded-lg text-primary">
          <Zap size={20} />
        </div>
        <h3 className="font-semibold text-lg">Smart Suggestion</h3>
      </div>
      
      <p className="text-sm text-text-muted mb-4 line-clamp-2">
        Based on your current {vehicle?.currentCharge}% charge and {vehicle?.brand}'s intake capacity, this is the most optimal stop.
      </p>

      <div className="bg-dark bg-opacity-50 border border-glass rounded-xl p-4 cursor-pointer hover:border-primary transition-colors">
        <div className="flex justify-between items-start mb-3">
          <h4 className="font-bold text-white">{bestCharger.name}</h4>
          <span className="flex items-center text-xs font-semibold bg-primary bg-opacity-20 text-primary rounded px-2 py-1">
            <Star size={12} fill="currentColor" className="mr-1"/> {bestCharger.rating}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Navigation size={14} className="text-accent" /> {bestCharger.distance}
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Zap size={14} className="text-warning" /> {bestCharger.power} (Ultra-Fast)
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Clock size={14} className="text-primary" /> {bestCharger.timeToCharge} to 80%
          </div>
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <DollarSign size={14} className="text-text-main" /> {bestCharger.cost}
          </div>
        </div>

        <button 
          className="w-full btn btn-primary text-sm py-2"
          onClick={() => {
            if (setActiveRoute && userLocation) {
              setActiveRoute({
                id: 1, name: 'VoltCharge Fast Station A', lat: userLocation.lat + 0.015, lng: userLocation.lng + 0.02, power: '150kW', distance: '2.1 km', cost: '$0.35/kWh', rating: 4.8
              });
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
