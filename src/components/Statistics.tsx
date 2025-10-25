'use client';

import { motion } from 'framer-motion';
import { Trophy, Calendar, Target } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';

interface StatisticsProps {
  className?: string;
}

export const Statistics: React.FC<StatisticsProps> = ({ className = '' }) => {
  const { 
    completedPomodoros, 
    completedPomodorosToday, 
    lastCompletedDate,
    settings 
  } = useTimerStore();

  const today = new Date().toDateString();
  const isTodayCompleted = lastCompletedDate === today;

  const stats = [
    {
      icon: Trophy,
      label: 'Total Pomodoros',
      value: completedPomodoros,
      color: 'text-yellow-500',
      bgColor: settings.darkMode ? 'bg-yellow-500/10' : 'bg-yellow-50',
    },
    {
      icon: Calendar,
      label: 'Today',
      value: isTodayCompleted ? completedPomodorosToday : 0,
      color: 'text-green-500',
      bgColor: settings.darkMode ? 'bg-green-500/10' : 'bg-green-50',
    },
    {
      icon: Target,
      label: 'Goal Progress',
      value: `${Math.min(completedPomodorosToday * 25, 100)}%`,
      color: 'text-blue-500',
      bgColor: settings.darkMode ? 'bg-blue-500/10' : 'bg-blue-50',
    },
  ];

  return (
    <motion.div
      className={`rounded-2xl p-6 transition-colors duration-300 ${
        settings.darkMode
          ? 'bg-gray-800 shadow-xl'
          : 'bg-white shadow-xl'
      } ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
        settings.darkMode ? 'text-white' : 'text-gray-900'
      }`}>
        Statistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={`p-4 rounded-xl transition-colors duration-300 ${stat.bgColor}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <div className="flex items-center mb-2">
              <stat.icon className={`w-5 h-5 mr-2 ${stat.color}`} />
              <span className={`text-sm font-medium transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {stat.label}
              </span>
            </div>
            <div className={`text-2xl font-bold transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-2">
          <span className={`text-sm font-medium transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Daily Goal Progress
          </span>
          <span className={`text-sm font-medium transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {completedPomodorosToday}/4
          </span>
        </div>
        
        <div className={`w-full rounded-full h-2 transition-colors duration-300 ${
          settings.darkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}>
          <motion.div
            className="h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((completedPomodorosToday / 4) * 100, 100)}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
        
        <p className={`text-xs mt-2 transition-colors duration-300 ${
          settings.darkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          Complete 4 pomodoros to reach your daily goal
        </p>
      </div>
    </motion.div>
  );
};
