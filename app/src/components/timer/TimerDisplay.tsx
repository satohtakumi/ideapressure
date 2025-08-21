import React from 'react';
import type { TimerDisplayProps } from '../../types';
import { CircularTimer } from './CircularTimer';
import { NumericCountdown } from './NumericCountdown';

interface TimerDisplayComponentProps extends TimerDisplayProps {
  variant?: 'circular' | 'numeric' | 'both';
}

export const TimerDisplay: React.FC<TimerDisplayComponentProps> = ({
  timeRemaining,
  totalTime,
  isActive,
  size = 'medium',
  variant = 'circular',
}) => {
  if (variant === 'numeric') {
    return <NumericCountdown timeRemaining={timeRemaining} isActive={isActive} />;
  }
  
  if (variant === 'both') {
    return (
      <div className="flex flex-col items-center space-y-6">
        <CircularTimer
          timeRemaining={timeRemaining}
          totalTime={totalTime}
          isActive={isActive}
          size={size}
        />
        <NumericCountdown
          timeRemaining={timeRemaining}
          isActive={isActive}
        />
      </div>
    );
  }
  
  return (
    <CircularTimer
      timeRemaining={timeRemaining}
      totalTime={totalTime}
      isActive={isActive}
      size={size}
    />
  );
};