import React, { useState } from 'react';
import { MapPin, Route, ArrowRight, BatteryCharging } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TripPlanner = () => {
  const { vehicle, setTripPlan } = useAppContext();
  const [destination, setDestination] = useState('');
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);

  const handlePlanTrip = (e) => {
    e.preventDefault();
    if (!destination) return;
    
    setCalculating(true);
    // Simulate API call for trip planning calculation
    setTimeout(() => {
      setCalculating(false);
      
      const distance = Math.floor(Math.random() * 200 + 100); // 100-300 km
      const estimatedRange = vehicle.maxRange * (vehicle.currentCharge / 100);
      
      const stops = distance > estimatedRange ? 1 : 0;
      
      setResult({
        destination,
        distance,
        stops,
        suggestion: stops > 0 ? 'SuperCharger Plaza C (at 120km mark)' : 'Charge is sufficient for this trip.'
      });
      
      setTripPlan({ destination, distance, stops });
    }, 1500);
  };

  return (
    <div className="glass-panel trip-planner-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-accent bg-opacity-20 p-2 rounded-lg text-accent">
          <Route size={20} />
        </div>
        <h3 className="font-semibold text-lg">AI Trip Planner</h3>
      </div>

      <form onSubmit={handlePlanTrip} className="mb-4">
        <label className="block text-sm text-text-muted mb-2">Where to?</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              className="input-field pl-10 h-full" 
              placeholder="Enter destination..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-accent px-4" disabled={calculating}>
            {calculating ? '...' : <ArrowRight size={20} />}
          </button>
        </div>
      </form>

      {result && (
        <div className="bg-opacity-40 bg-dark p-4 rounded-xl border border-glass animate-fade-in-up mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">{result.distance} km trip</span>
            {result.stops > 0 ? (
               <span className="text-warning text-xs font-bold px-2 py-1 bg-warning bg-opacity-20 rounded">
                 {result.stops} STOP NEEDED
               </span>
            ) : (
               <span className="text-primary text-xs font-bold px-2 py-1 bg-primary bg-opacity-20 rounded">
                 NO STOPS
               </span>
            )}
          </div>
          
          <div className="flex items-start gap-2 text-sm text-text-muted mt-3">
             <BatteryCharging size={16} className="shrink-0 mt-0.5" color="var(--primary)"/>
             <p>{result.suggestion}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TripPlanner;
