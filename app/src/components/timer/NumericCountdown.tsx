import React from 'react';
import type { NumericCountdownProps } from '../../types';
import { getTimerColor, getTimerColorHex, formatTime } from '../../utils/timerUtils';

export const NumericCountdown: React.FC<NumericCountdownProps> = ({
  timeRemaining,
  isActive,
  format = 'seconds',
}) => {
  const color = getTimerColor(timeRemaining, timeRemaining); // Use simple color logic
  const colorHex = getTimerColorHex(color);
  const formattedTime = formatTime(timeRemaining, format);

  return (
    <div className="text-center">
      <div 
        className="text-6xl font-bold font-mono transition-colors duration-300"
        style={{ 
          color: colorHex,
          textShadow: isActive ? `0 0 20px ${colorHex}40` : 'none',
        }}
      >
        {formattedTime}
      </div>
      <div className="text-gray-500 text-sm uppercase tracking-wide mt-2">
        {format === 'seconds' ? '秒' : '残り時間'}
      </div>
    </div>
  );
};