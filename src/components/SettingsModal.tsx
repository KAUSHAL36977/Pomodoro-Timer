'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';
import { useState } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings, toggleDarkMode } = useTimerStore();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(localSettings);
    onClose();
  };

  const handleCancel = () => {
    setLocalSettings(settings);
    onClose();
  };

  const updateLocalSetting = (key: keyof typeof localSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={`relative w-full max-w-md rounded-2xl p-6 transition-colors duration-300 ${
                settings.darkMode
                  ? 'bg-gray-800 shadow-2xl'
                  : 'bg-white shadow-2xl'
              }`}
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", bounce: 0.3 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Settings</h2>
                <button
                  onClick={onClose}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    settings.darkMode
                      ? 'hover:bg-gray-700 text-gray-400 hover:text-white'
                      : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Settings Content */}
              <div className="space-y-6">
                {/* Timer Durations */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Timer Durations</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Pomodoro (minutes)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={localSettings.pomodoroDuration}
                        onChange={(e) => updateLocalSetting('pomodoroDuration', parseInt(e.target.value))}
                        className={`w-full px-3 py-2 rounded-lg border transition-colors duration-200 ${
                          settings.darkMode
                            ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500'
                            : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                        }`}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Short Break (minutes)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={localSettings.shortBreakDuration}
                        onChange={(e) => updateLocalSetting('shortBreakDuration', parseInt(e.target.value))}
                        className={`w-full px-3 py-2 rounded-lg border transition-colors duration-200 ${
                          settings.darkMode
                            ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500'
                            : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                        }`}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Long Break (minutes)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        value={localSettings.longBreakDuration}
                        onChange={(e) => updateLocalSetting('longBreakDuration', parseInt(e.target.value))}
                        className={`w-full px-3 py-2 rounded-lg border transition-colors duration-200 ${
                          settings.darkMode
                            ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500'
                            : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Auto Start Options */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Auto Start</h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localSettings.autoStartBreaks}
                        onChange={(e) => updateLocalSetting('autoStartBreaks', e.target.checked)}
                        className="mr-3"
                      />
                      <span>Auto-start breaks</span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={localSettings.autoStartPomodoros}
                        onChange={(e) => updateLocalSetting('autoStartPomodoros', e.target.checked)}
                        className="mr-3"
                      />
                      <span>Auto-start pomodoros</span>
                    </label>
                  </div>
                </div>

                {/* Sound Settings */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Notifications</h3>
                  <div className="flex items-center">
                    <button
                      onClick={() => updateLocalSetting('soundEnabled', !localSettings.soundEnabled)}
                      className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
                        settings.darkMode
                          ? localSettings.soundEnabled
                            ? 'bg-green-600 hover:bg-green-700'
                            : 'bg-gray-700 hover:bg-gray-600'
                          : localSettings.soundEnabled
                            ? 'bg-green-500 hover:bg-green-600'
                            : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                    >
                      {localSettings.soundEnabled ? (
                        <Volume2 className="w-4 h-4 mr-2" />
                      ) : (
                        <VolumeX className="w-4 h-4 mr-2" />
                      )}
                      <span className="text-sm font-medium">
                        {localSettings.soundEnabled ? 'Sound On' : 'Sound Off'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Theme Toggle */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">Theme</h3>
                  <button
                    onClick={() => {
                      updateLocalSetting('darkMode', !localSettings.darkMode);
                      toggleDarkMode();
                    }}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
                      settings.darkMode
                        ? 'bg-gray-700 hover:bg-gray-600'
                        : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    {localSettings.darkMode ? (
                      <Moon className="w-4 h-4 mr-2" />
                    ) : (
                      <Sun className="w-4 h-4 mr-2" />
                    )}
                    <span className="text-sm font-medium">
                      {localSettings.darkMode ? 'Dark Mode' : 'Light Mode'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={handleCancel}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    settings.darkMode
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    settings.darkMode
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
