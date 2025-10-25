import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  pomodoroDuration: number; // in minutes
  shortBreakDuration: number; // in minutes
  longBreakDuration: number; // in minutes
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  soundEnabled: boolean;
  darkMode: boolean;
}

export interface TimerState {
  // Timer state
  mode: TimerMode;
  timeLeft: number; // in seconds
  isRunning: boolean;
  isPaused: boolean;
  
  // Settings
  settings: TimerSettings;
  
  // Statistics
  completedPomodoros: number;
  completedPomodorosToday: number;
  lastCompletedDate: string;
  
  // Actions
  setMode: (mode: TimerMode) => void;
  setTimeLeft: (time: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
  completePomodoro: () => void;
  toggleDarkMode: () => void;
}

const defaultSettings: TimerSettings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  darkMode: false,
};

const getInitialTime = (mode: TimerMode, settings: TimerSettings): number => {
  switch (mode) {
    case 'pomodoro':
      return settings.pomodoroDuration * 60;
    case 'shortBreak':
      return settings.shortBreakDuration * 60;
    case 'longBreak':
      return settings.longBreakDuration * 60;
    default:
      return settings.pomodoroDuration * 60;
  }
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      // Initial state
      mode: 'pomodoro',
      timeLeft: defaultSettings.pomodoroDuration * 60,
      isRunning: false,
      isPaused: false,
      settings: defaultSettings,
      completedPomodoros: 0,
      completedPomodorosToday: 0,
      lastCompletedDate: '',

      // Actions
      setMode: (mode: TimerMode) => {
        const { settings } = get();
        const newTimeLeft = getInitialTime(mode, settings);
        set({
          mode,
          timeLeft: newTimeLeft,
          isRunning: false,
          isPaused: false,
        });
      },

      setTimeLeft: (time: number) => {
        set({ timeLeft: time });
      },

      startTimer: () => {
        set({ isRunning: true, isPaused: false });
      },

      pauseTimer: () => {
        set({ isRunning: false, isPaused: true });
      },

      resetTimer: () => {
        const { mode, settings } = get();
        const initialTime = getInitialTime(mode, settings);
        set({
          timeLeft: initialTime,
          isRunning: false,
          isPaused: false,
        });
      },

      tick: () => {
        const { timeLeft, mode, settings, isRunning } = get();
        
        if (!isRunning || timeLeft <= 0) return;

        const newTimeLeft = timeLeft - 1;
        
        if (newTimeLeft <= 0) {
          // Timer finished
          set({ 
            timeLeft: 0, 
            isRunning: false, 
            isPaused: false 
          });

          // Play sound if enabled
          if (settings.soundEnabled) {
            // We'll implement sound notification later
            console.log('Timer finished!');
          }

          // Auto-switch modes if enabled
          const { autoStartBreaks, autoStartPomodoros } = settings;
          
          if (mode === 'pomodoro') {
            // Complete pomodoro
            get().completePomodoro();
            
            // Switch to break
            const nextMode = get().completedPomodoros % 4 === 0 ? 'longBreak' : 'shortBreak';
            get().setMode(nextMode);
            
            if (autoStartBreaks) {
              setTimeout(() => get().startTimer(), 1000);
            }
          } else {
            // Break finished, switch to pomodoro
            get().setMode('pomodoro');
            
            if (autoStartPomodoros) {
              setTimeout(() => get().startTimer(), 1000);
            }
          }
        } else {
          set({ timeLeft: newTimeLeft });
        }
      },

      updateSettings: (newSettings: Partial<TimerSettings>) => {
        const { settings, mode } = get();
        const updatedSettings = { ...settings, ...newSettings };
        const newTimeLeft = getInitialTime(mode, updatedSettings);
        
        set({
          settings: updatedSettings,
          timeLeft: newTimeLeft,
        });
      },

      completePomodoro: () => {
        const { completedPomodoros, completedPomodorosToday, lastCompletedDate } = get();
        const today = new Date().toDateString();
        
        const newCompletedPomodoros = completedPomodoros + 1;
        const newCompletedToday = lastCompletedDate === today 
          ? completedPomodorosToday + 1 
          : 1;
        
        set({
          completedPomodoros: newCompletedPomodoros,
          completedPomodorosToday: newCompletedToday,
          lastCompletedDate: today,
        });
      },

      toggleDarkMode: () => {
        const { settings } = get();
        set({
          settings: {
            ...settings,
            darkMode: !settings.darkMode,
          },
        });
      },
    }),
    {
      name: 'pomodoro-timer-storage',
      partialize: (state) => ({
        settings: state.settings,
        completedPomodoros: state.completedPomodoros,
        completedPomodorosToday: state.completedPomodorosToday,
        lastCompletedDate: state.lastCompletedDate,
      }),
    }
  )
);
