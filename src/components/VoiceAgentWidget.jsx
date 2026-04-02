import React, { useState } from 'react';
import { Mic, Waves, X, Bot, Battery, Navigation, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const VoiceAgentWidget = () => {
  const [isListening, setIsListening] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [transcript, setTranscript] = useState('');
  const { setVehicle, vehicle, setActiveRoute, setTripPlan, userLocation } = useAppContext();

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    setIsListening(true);
    setTranscript('Listening...');
    setShowOptions(true);
    
    setTimeout(() => {
      setTranscript("How can I help with your journey today?");
    }, 1500);
  };

  const stopListening = () => {
    setIsListening(false);
    setTimeout(() => {
      if(!isListening) setShowOptions(false);
    }, 2000);
  };

  const handleSimulateCommand = (commandType) => {
    setIsListening(true);
    setTranscript("Processing query...");
    
    setTimeout(() => {
      setIsListening(false);
      switch(commandType) {
        case 'battery':
          setTranscript(`Your battery is at ${Math.floor(vehicle?.currentCharge || 0)}%. You have enough range to reach downtown without charging.`);
          break;
        case 'charge':
          setTranscript("Finding nearest fast chargers... Routing to City Grid Charge D.");
          if (setActiveRoute && userLocation) {
            setActiveRoute({
              id: 4, name: 'City Grid Charge D', lat: userLocation.lat - 0.01, lng: userLocation.lng - 0.02, power: '22kW', distance: '1.8 km', cost: 'Free', rating: 3.9
            });
          }
          break;
        case 'navigate':
          setTranscript("Setting destination to Downtown. It will take approximately 25 minutes.");
          if (setTripPlan) {
            setTripPlan({ destination: 'Downtown', distance: 15, stops: 0 });
          }
          break;
        default:
          setTranscript("I didn't quite catch that.");
      }
    }, 1500);
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
      {/* Voice Assistant Panel */}
      {showOptions && (
        <div className="glass-panel" style={{ width: '320px', padding: 0, overflow: 'hidden', animation: 'fadeInUp 0.3s ease-out', transformOrigin: 'bottom right' }}>
          <div className="bg-dark p-4 border-b border-glass flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot color="var(--primary)" size={20} />
              <h3 style={{ margin: 0, color: 'white' }}>Volt AI Voice</h3>
            </div>
            <button onClick={() => setShowOptions(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
          
          <div className="p-5">
            <div className="relative mb-5" style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '16px', border: '1px solid var(--glass-border)' }}>
              <p style={{ margin: 0, fontSize: '14px', fontWeight: 500, color: 'white', minHeight: '40px', display: 'flex', alignItems: 'center' }}>
                {transcript}
              </p>
            </div>

            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Suggested Commands</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                onClick={() => handleSimulateCommand('battery')}
                style={{ width: '100%', textAlign: 'left', background: 'rgba(15,23,42,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <Battery size={16} color="var(--primary)" />
                <span style={{ fontSize: '14px' }}>"Check my battery range"</span>
              </button>
              
              <button 
                onClick={() => handleSimulateCommand('charge')}
                style={{ width: '100%', textAlign: 'left', background: 'rgba(15,23,42,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <Zap size={16} color="var(--primary)" />
                <span style={{ fontSize: '14px' }}>"Find nearest fast charger"</span>
              </button>
              
              <button 
                onClick={() => handleSimulateCommand('navigate')}
                style={{ width: '100%', textAlign: 'left', background: 'rgba(15,23,42,0.5)', padding: '12px', borderRadius: '8px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <Navigation size={16} color="var(--primary)" />
                <span style={{ fontSize: '14px' }}>"Navigate to Home"</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={handleMicClick}
        style={{
          width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: isListening ? 'var(--primary)' : 'var(--bg-dark)',
          border: `2px solid ${isListening ? 'var(--primary)' : 'var(--glass-border)'}`,
          cursor: 'pointer',
          boxShadow: isListening ? '0 0 20px rgba(16,185,129,0.5)' : '0 10px 25px rgba(0,0,0,0.5)',
          transition: 'all 0.3s ease'
        }}
      >
        {isListening ? (
          <Waves size={28} color="var(--bg-dark)" />
        ) : (
          <Mic size={28} color="var(--primary)" />
        )}
      </button>
    </div>
  );
};

export default VoiceAgentWidget;
