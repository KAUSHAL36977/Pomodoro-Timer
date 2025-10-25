'use client';

import { useEffect, useState } from 'react';
import { Timer } from '@/components/Timer';
import { SettingsModal } from '@/components/SettingsModal';
import { Statistics } from '@/components/Statistics';
import { Settings, BarChart3 } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const { settings, startTimer, pauseTimer, resetTimer, setMode } = useTimerStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Prevent shortcuts when typing in inputs
      if (event.target instanceof HTMLInputElement) return;

      switch (event.code) {
        case 'Space':
          event.preventDefault();
          const { isRunning } = useTimerStore.getState();
          if (isRunning) {
            pauseTimer();
          } else {
            startTimer();
          }
          break;
        case 'KeyR':
          event.preventDefault();
          resetTimer();
          break;
        case 'KeyP':
          event.preventDefault();
          setMode('pomodoro');
          break;
        case 'KeyS':
          event.preventDefault();
          setMode('shortBreak');
          break;
        case 'KeyL':
          event.preventDefault();
          setMode('longBreak');
          break;
        case 'Escape':
          setIsSettingsOpen(false);
          setShowStats(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [startTimer, pauseTimer, resetTimer, setMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      settings.darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      {/* Header with controls */}
      <header className="absolute top-0 right-0 p-6 z-10">
        <div className="flex gap-3">
          <button
            onClick={() => setShowStats(!showStats)}
            className={`p-3 rounded-xl transition-all duration-300 ${
              settings.darkMode
                ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white'
                : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-800'
            } shadow-lg`}
            title="Statistics (Escape to close)"
          >
            <BarChart3 className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setIsSettingsOpen(true)}
            className={`p-3 rounded-xl transition-all duration-300 ${
              settings.darkMode
                ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white'
                : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-800'
            } shadow-lg`}
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Timer */}
      <Timer />

      {/* Statistics Panel */}
      {showStats && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowStats(false)} />
          <div className="relative w-full max-w-2xl">
            <Statistics />
          </div>
        </div>
      )}

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />

      {/* Keyboard Shortcuts Help */}
      <div className={`fixed bottom-4 left-4 text-xs transition-colors duration-300 ${
        settings.darkMode ? 'text-gray-500' : 'text-gray-400'
      }`}>
        <div className="space-y-1">
          <div>Space: Start/Pause</div>
          <div>R: Reset</div>
          <div>P: Pomodoro</div>
          <div>S: Short Break</div>
          <div>L: Long Break</div>
          <div>Esc: Close panels</div>
        </div>
      </div>
    </div>
  );
}
