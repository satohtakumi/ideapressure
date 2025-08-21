import type { TimerColor } from '../types';
import { DEFAULT_COLOR_THRESHOLDS } from '../types';

export const getTimerColor = (
  timeRemaining: number,
  totalTime: number,
  thresholds = DEFAULT_COLOR_THRESHOLDS
): TimerColor => {
  const percentage = timeRemaining / totalTime;
  
  if (percentage <= thresholds.critical) return 'critical';
  if (percentage <= thresholds.warning) return 'warning';
  return 'normal';
};

export const formatTime = (seconds: number, format: 'seconds' | 'minutes:seconds' = 'seconds'): string => {
  if (format === 'seconds') {
    return Math.ceil(seconds).toString();
  }
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.ceil(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getTimerColorHex = (color: TimerColor): string => {
  switch (color) {
    case 'normal':
      return '#10b981'; // Green
    case 'warning':
      return '#f59e0b'; // Yellow
    case 'critical':
      return '#ef4444'; // Red
    default:
      return '#10b981';
  }
};

export const calculateProgress = (timeRemaining: number, totalTime: number): number => {
  return Math.max(0, Math.min(1, 1 - (timeRemaining / totalTime)));
};