export interface TimerState {
  timeRemaining: number;
  isActive: boolean;
  isPaused: boolean;
  totalDuration: number;
}

export interface TimerDisplayProps {
  timeRemaining: number;
  totalTime: number;
  isActive: boolean;
  size?: 'small' | 'medium' | 'large';
  showProgress?: boolean;
}

export interface CircularTimerProps extends TimerDisplayProps {
  strokeWidth?: number;
  radius?: number;
}

export interface NumericCountdownProps {
  timeRemaining: number;
  isActive: boolean;
  format?: 'seconds' | 'minutes:seconds';
}

export type TimerColor = 'normal' | 'warning' | 'critical';

export interface TimerColorThresholds {
  warning: number; // percentage (0-1)
  critical: number; // percentage (0-1)
}

export const DEFAULT_COLOR_THRESHOLDS: TimerColorThresholds = {
  warning: 0.3, // 30% remaining
  critical: 0.1, // 10% remaining
};