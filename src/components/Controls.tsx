'use client';

import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useTimer } from '@/hooks/useTimer';

interface ControlsProps {
  className?: string;
}

export const Controls: React.FC<ControlsProps> = ({ className = '' }) => {
  const { isRunning, isPaused, handleStartPause, handleReset, settings } = useTimer();

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      {/* Start/Pause Button */}
      <motion.button
        onClick={handleStartPause}
        className={`relative flex items-center justify-center w-16 h-16 rounded-full transition-all duration-300 ${
          settings.darkMode
            ? isRunning
              ? 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/30'
              : 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/30'
            : isRunning
              ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30'
              : 'bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", bounce: 0.3 }}
      >
        <motion.div
          key={isRunning ? 'pause' : 'play'}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.3, type: "spring", bounce: 0.4 }}
        >
          {isRunning ? (
            <Pause className="w-6 h-6 text-white" />
          ) : (
            <Play className="w-6 h-6 text-white ml-0.5" />
          )}
        </motion.div>
      </motion.button>

      {/* Reset Button */}
      <motion.button
        onClick={handleReset}
        className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
          settings.darkMode
            ? 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'
            : 'bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-800'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", bounce: 0.3 }}
      >
        <RotateCcw className="w-5 h-5" />
      </motion.button>
    </div>
  );
};
