'use client';

import { motion } from 'framer-motion';
import { useTimer } from '@/hooks/useTimer';
import { TimerMode } from '@/store/useTimerStore';

interface ModeSelectorProps {
  className?: string;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ className = '' }) => {
  const { mode, handleModeChange, settings } = useTimer();

  const modes: { key: TimerMode; label: string; duration: number }[] = [
    { 
      key: 'pomodoro', 
      label: 'Pomodoro', 
      duration: settings.pomodoroDuration 
    },
    { 
      key: 'shortBreak', 
      label: 'Short Break', 
      duration: settings.shortBreakDuration 
    },
    { 
      key: 'longBreak', 
      label: 'Long Break', 
      duration: settings.longBreakDuration 
    },
  ];

  return (
    <div className={`flex rounded-xl p-1 ${
      settings.darkMode 
        ? 'bg-gray-800 shadow-inner' 
        : 'bg-gray-100 shadow-inner'
    } ${className}`}>
      {modes.map((modeOption) => (
        <motion.button
          key={modeOption.key}
          onClick={() => handleModeChange(modeOption.key)}
          className={`relative flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            mode === modeOption.key
              ? settings.darkMode
                ? 'text-white'
                : 'text-gray-900'
              : settings.darkMode
                ? 'text-gray-400 hover:text-gray-200'
                : 'text-gray-600 hover:text-gray-800'
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {mode === modeOption.key && (
            <motion.div
              className={`absolute inset-0 rounded-lg ${
                settings.darkMode
                  ? 'bg-gray-700 shadow-lg'
                  : 'bg-white shadow-lg'
              }`}
              layoutId="activeMode"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-sm font-semibold">
              {modeOption.label}
            </span>
            <span className={`text-xs ${
              settings.darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {modeOption.duration}m
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
};
