import { useState, useEffect, useCallback, useRef } from 'react';

export type WatchMode = 'TIME' | 'STOPWATCH' | 'ALARM';

export interface WatchState {
  currentTime: Date;
  currentMode: WatchMode;
  is24Hour: boolean;
  alarmSet: boolean;
  alarmTime: string;
  stopwatchTime: number;
  stopwatchRunning: boolean;
  isLightOn: boolean;
}

export const useWatch = () => {
  const [state, setState] = useState<WatchState>({
    currentTime: new Date(),
    currentMode: 'TIME',
    is24Hour: false,
    alarmSet: true,
    alarmTime: '06:30',
    stopwatchTime: 0,
    stopwatchRunning: false,
    isLightOn: false,
  });

  const stopwatchIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Update current time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({ ...prev, currentTime: new Date() }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Stopwatch logic
  useEffect(() => {
    if (state.stopwatchRunning) {
      stopwatchIntervalRef.current = setInterval(() => {
        setState(prev => ({
          ...prev,
          stopwatchTime: prev.stopwatchTime + 1
        }));
      }, 10); // Update every 10ms for centiseconds
    } else {
      if (stopwatchIntervalRef.current) {
        clearInterval(stopwatchIntervalRef.current);
        stopwatchIntervalRef.current = null;
      }
    }

    return () => {
      if (stopwatchIntervalRef.current) {
        clearInterval(stopwatchIntervalRef.current);
      }
    };
  }, [state.stopwatchRunning]);

  // Format time display
  const formatTime = useCallback((time: Date, is24Hour: boolean) => {
    const hours = is24Hour ? 
      time.getHours().toString().padStart(2, '0') :
      ((time.getHours() % 12) || 12).toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }, []);

  // Format date display
  const formatDate = useCallback((date: Date) => {
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 
                   'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dateNum = date.getDate().toString().padStart(2, '0');
    return `${dayName} ${monthName} ${dateNum}`;
  }, []);

  // Format stopwatch time
  const formatStopwatch = useCallback((centiseconds: number) => {
    const totalSeconds = Math.floor(centiseconds / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const cs = centiseconds % 100;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${cs.toString().padStart(2, '0')}`;
  }, []);

  // Get AM/PM for 12-hour format
  const getAmPm = useCallback((time: Date) => {
    return time.getHours() >= 12 ? 'PM' : 'AM';
  }, []);

  // Button handlers
  const switchMode = useCallback(() => {
    setState(prev => {
      const modes: WatchMode[] = ['TIME', 'STOPWATCH', 'ALARM'];
      const currentIndex = modes.indexOf(prev.currentMode);
      const nextMode = modes[(currentIndex + 1) % modes.length];
      return { ...prev, currentMode: nextMode };
    });
  }, []);

  const startStop = useCallback(() => {
    setState(prev => {
      if (prev.currentMode === 'STOPWATCH') {
        return { ...prev, stopwatchRunning: !prev.stopwatchRunning };
      }
      if (prev.currentMode === 'TIME') {
        return { ...prev, is24Hour: !prev.is24Hour };
      }
      return prev;
    });
  }, []);

  const reset = useCallback(() => {
    setState(prev => {
      if (prev.currentMode === 'STOPWATCH') {
        return {
          ...prev,
          stopwatchTime: 0,
          stopwatchRunning: false
        };
      }
      if (prev.currentMode === 'ALARM') {
        return { ...prev, alarmSet: !prev.alarmSet };
      }
      return prev;
    });
  }, []);

  const toggleLight = useCallback(() => {
    setState(prev => ({ ...prev, isLightOn: true }));
    
    // Clear existing timeout
    if (lightTimeoutRef.current) {
      clearTimeout(lightTimeoutRef.current);
    }
    
    // Turn off light after 2 seconds
    lightTimeoutRef.current = setTimeout(() => {
      setState(prev => ({ ...prev, isLightOn: false }));
    }, 2000);
  }, []);

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (lightTimeoutRef.current) {
        clearTimeout(lightTimeoutRef.current);
      }
    };
  }, []);

  return {
    state,
    formatTime,
    formatDate,
    formatStopwatch,
    getAmPm,
    switchMode,
    startStop,
    reset,
    toggleLight,
  };
};
