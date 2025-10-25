'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Volume2, VolumeX, Sun, Moon } from 'lucide-react';
import Link from 'next/link';
import { useTimerStore } from '@/store/useTimerStore';
import { useState } from 'react';

export default function SettingsPage() {
  const { settings, updateSettings, toggleDarkMode } = useTimerStore();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    updateSettings(localSettings);
  };

  const updateLocalSetting = (key: keyof typeof localSettings, value: any) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      settings.darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <header className="p-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className={`p-2 rounded-lg transition-colors duration-200 ${
              settings.darkMode
                ? 'hover:bg-gray-800 text-gray-300 hover:text-white'
                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-800'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className={`text-3xl font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Settings
          </h1>
        </div>
      </header>

      {/* Settings Content */}
      <main className="max-w-4xl mx-auto p-6">
        <motion.div
          className={`rounded-2xl p-8 transition-colors duration-300 ${
            settings.darkMode
              ? 'bg-gray-800 shadow-xl'
              : 'bg-white shadow-xl'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Timer Durations */}
          <section className="mb-8">
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Timer Durations
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Pomodoro (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.pomodoroDuration}
                  onChange={(e) => updateLocalSetting('pomodoroDuration', parseInt(e.target.value))}
                  className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 ${
                    settings.darkMode
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Short Break (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={localSettings.shortBreakDuration}
                  onChange={(e) => updateLocalSetting('shortBreakDuration', parseInt(e.target.value))}
                  className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 ${
                    settings.darkMode
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Long Break (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings.longBreakDuration}
                  onChange={(e) => updateLocalSetting('longBreakDuration', parseInt(e.target.value))}
                  className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 ${
                    settings.darkMode
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                  }`}
                />
              </div>
            </div>
          </section>

          {/* Auto Start Options */}
          <section className="mb-8">
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Auto Start Options
            </h2>
            
            <div className="space-y-4">
              <label className={`flex items-center p-4 rounded-xl transition-colors duration-200 ${
                settings.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
              }`}>
                <input
                  type="checkbox"
                  checked={localSettings.autoStartBreaks}
                  onChange={(e) => updateLocalSetting('autoStartBreaks', e.target.checked)}
                  className="mr-4 w-5 h-5"
                />
                <div>
                  <div className={`font-medium transition-colors duration-300 ${
                    settings.darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Auto-start breaks
                  </div>
                  <div className={`text-sm transition-colors duration-300 ${
                    settings.darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Automatically start break timers when pomodoros complete
                  </div>
                </div>
              </label>
              
              <label className={`flex items-center p-4 rounded-xl transition-colors duration-200 ${
                settings.darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
              }`}>
                <input
                  type="checkbox"
                  checked={localSettings.autoStartPomodoros}
                  onChange={(e) => updateLocalSetting('autoStartPomodoros', e.target.checked)}
                  className="mr-4 w-5 h-5"
                />
                <div>
                  <div className={`font-medium transition-colors duration-300 ${
                    settings.darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Auto-start pomodoros
                  </div>
                  <div className={`text-sm transition-colors duration-300 ${
                    settings.darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Automatically start pomodoro timers when breaks complete
                  </div>
                </div>
              </label>
            </div>
          </section>

          {/* Notifications */}
          <section className="mb-8">
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Notifications
            </h2>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-gray-100 dark:bg-gray-700">
              <div>
                <div className={`font-medium transition-colors duration-300 ${
                  settings.darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Sound Notifications
                </div>
                <div className={`text-sm transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Play sound when timer completes
                </div>
              </div>
              
              <button
                onClick={() => updateLocalSetting('soundEnabled', !localSettings.soundEnabled)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
                  settings.darkMode
                    ? localSettings.soundEnabled
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-gray-600 hover:bg-gray-500'
                    : localSettings.soundEnabled
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'bg-gray-300 hover:bg-gray-400'
                }`}
              >
                {localSettings.soundEnabled ? (
                  <Volume2 className="w-4 h-4 mr-2" />
                ) : (
                  <VolumeX className="w-4 h-4 mr-2" />
                )}
                <span className="text-sm font-medium">
                  {localSettings.soundEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </button>
            </div>
          </section>

          {/* Theme */}
          <section className="mb-8">
            <h2 className={`text-2xl font-bold mb-6 transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Appearance
            </h2>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-gray-100 dark:bg-gray-700">
              <div>
                <div className={`font-medium transition-colors duration-300 ${
                  settings.darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Theme
                </div>
                <div className={`text-sm transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Choose between light and dark mode
                </div>
              </div>
              
              <button
                onClick={() => {
                  updateLocalSetting('darkMode', !localSettings.darkMode);
                  toggleDarkMode();
                }}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
                  settings.darkMode
                    ? 'bg-gray-600 hover:bg-gray-500'
                    : 'bg-gray-300 hover:bg-gray-400'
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
          </section>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className={`px-8 py-3 rounded-xl font-medium transition-colors duration-200 ${
                settings.darkMode
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              Save Settings
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
