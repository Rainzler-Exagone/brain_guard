import { useEffect, useRef } from 'react';
import { useEEGStore } from '../lib/store';

export function useEEGStream() {
  const { 
    status, 
    addDataPoint, 
    setPreSeizure, 
    offlineChannels, 
    activeChannelIndex, 
    playbackIndex, 
    playbackRate,
    incrementPlayback 
  } = useEEGStore();
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (status === 'live' || status === 'simulated') {
      intervalRef.current = setInterval(() => {
        const timestamp = Date.now();
        let value = 0;
        let channel = 'Ch1';

        if (status === 'simulated' && offlineChannels.length > 0 && offlineChannels[activeChannelIndex]) {
          // Play from the EDF file
          const activeCh = offlineChannels[activeChannelIndex];
          value = activeCh.samples[playbackIndex % activeCh.samples.length];
          channel = activeCh.channelName;
          incrementPlayback();
        } else {
          // Fallback Random / Live Wave
          value = 
            Math.sin(timestamp / 50) * 20 + 
            Math.sin(timestamp / 100) * 10 + 
            Math.random() * 5;
        }
        
        addDataPoint({ timestamp, value, channel });

        // Simple anomaly detection logic on actual values
        if (value > 30) {
          setPreSeizure(true);
        } else if (value < -30) {
          setPreSeizure(false);
        }
      }, Math.floor(1000 / playbackRate)); // Dynamically adjusted telemetry rate
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [
    status, addDataPoint, setPreSeizure, 
    offlineChannels, activeChannelIndex, playbackIndex, playbackRate, incrementPlayback
  ]);
}
