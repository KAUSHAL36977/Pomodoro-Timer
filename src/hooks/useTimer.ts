import { useEffect, useRef } from 'react';
import { useTimerStore } from '@/store/useTimerStore';

export const useTimer = () => {
  const {
    timeLeft,
    isRunning,
    isPaused,
    mode,
    settings,
    tick,
    startTimer,
    pauseTimer,
    resetTimer,
    setMode,
  } = useTimerStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const getProgress = (): number => {
    const { settings } = useTimerStore.getState();
    const totalTime = getTotalTimeForMode(mode, settings);
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  // Get total time for current mode
  const getTotalTimeForMode = (currentMode: string, currentSettings: typeof settings): number => {
    switch (currentMode) {
      case 'pomodoro':
        return currentSettings.pomodoroDuration * 60;
      case 'shortBreak':
        return currentSettings.shortBreakDuration * 60;
      case 'longBreak':
        return currentSettings.longBreakDuration * 60;
      default:
        return currentSettings.pomodoroDuration * 60;
    }
  };

  // Handle timer tick
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        tick();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, tick]);

  // Handle timer completion
  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      // Timer finished - this is handled in the store's tick function
      // We can add additional completion logic here if needed
    }
  }, [timeLeft, isRunning]);

  // Play notification sound
  const playNotificationSound = () => {
    if (settings.soundEnabled) {
      // Create a simple beep sound using Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    }
  };

  // Handle mode change
  const handleModeChange = (newMode: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    if (isRunning) {
      pauseTimer();
    }
    setMode(newMode);
  };

  // Handle start/pause toggle
  const handleStartPause = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  };

  // Handle reset
  const handleReset = () => {
    pauseTimer();
    resetTimer();
  };

  return {
    // State
    timeLeft,
    isRunning,
    isPaused,
    mode,
    settings,
    
    // Computed values
    formattedTime: formatTime(timeLeft),
    progress: getProgress(),
    
    // Actions
    handleModeChange,
    handleStartPause,
    handleReset,
    playNotificationSound,
    
    // Utilities
    formatTime,
    getProgress,
  };
};
