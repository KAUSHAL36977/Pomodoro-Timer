'use client';

import { motion } from 'framer-motion';
import { useTimer } from '@/hooks/useTimer';

interface ProgressCircleProps {
  size?: number;
  strokeWidth?: number;
}

export const ProgressCircle: React.FC<ProgressCircleProps> = ({ 
  size = 300, 
  strokeWidth = 8 
}) => {
  const { progress, mode, settings } = useTimer();
  
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Color based on mode
  const getModeColor = () => {
    if (settings.darkMode) {
      switch (mode) {
        case 'pomodoro':
          return '#ef4444'; // red-500
        case 'shortBreak':
          return '#22c55e'; // green-500
        case 'longBreak':
          return '#3b82f6'; // blue-500
        default:
          return '#ef4444';
      }
    } else {
      switch (mode) {
        case 'pomodoro':
          return '#dc2626'; // red-600
        case 'shortBreak':
          return '#16a34a'; // green-600
        case 'longBreak':
          return '#2563eb'; // blue-600
        default:
          return '#dc2626';
      }
    }
  };

  const modeColor = getModeColor();

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={settings.darkMode ? '#374151' : '#e5e7eb'}
          strokeWidth={strokeWidth}
          fill="none"
          className="transition-colors duration-300"
        />
        
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={modeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-300 ease-in-out"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`text-6xl font-bold mb-2 transition-colors duration-300 ${
            settings.darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {useTimer().formattedTime}
          </div>
          <div className={`text-lg font-medium transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {mode === 'pomodoro' && 'Focus Time'}
            {mode === 'shortBreak' && 'Short Break'}
            {mode === 'longBreak' && 'Long Break'}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
