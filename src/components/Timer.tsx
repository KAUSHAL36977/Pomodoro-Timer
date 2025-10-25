'use client';

import { motion } from 'framer-motion';
import { ProgressCircle } from './ProgressCircle';
import { ModeSelector } from './ModeSelector';
import { Controls } from './Controls';
import { useTimer } from '@/hooks/useTimer';

interface TimerProps {
  className?: string;
}

export const Timer: React.FC<TimerProps> = ({ className = '' }) => {
  const { settings } = useTimer();

  return (
    <motion.div
      className={`flex flex-col items-center justify-center min-h-screen p-6 transition-colors duration-300 ${
        settings.darkMode 
          ? 'bg-gray-900 text-white' 
          : 'bg-gray-50 text-gray-900'
      } ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="mb-8 text-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h1 className={`text-4xl font-bold mb-2 transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Pomodoro Timer
        </h1>
        <p className={`text-lg transition-colors duration-300 ${
          settings.darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Stay focused, stay productive
        </p>
      </motion.div>

      {/* Main Timer Container */}
      <motion.div
        className={`relative rounded-3xl p-8 transition-all duration-300 ${
          settings.darkMode
            ? 'bg-gray-800 shadow-2xl shadow-gray-900/50'
            : 'bg-white shadow-2xl shadow-gray-200/50'
        }`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.3 }}
      >
        {/* Mode Selector */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <ModeSelector />
        </motion.div>

        {/* Progress Circle */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6, type: "spring", bounce: 0.4 }}
        >
          <ProgressCircle />
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Controls />
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="mt-8 text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <p className={`text-sm transition-colors duration-300 ${
          settings.darkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          Press spacebar to start/pause • Press 'r' to reset
        </p>
      </motion.div>
    </motion.div>
  );
};
