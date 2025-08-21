import React from 'react';
import type { CircularTimerProps } from '../../types';
import { getTimerColor, getTimerColorHex, calculateProgress } from '../../utils/timerUtils';

export const CircularTimer: React.FC<CircularTimerProps> = ({
  timeRemaining,
  totalTime,
  isActive,
  size = 'medium',
}) => {
  const progress = calculateProgress(timeRemaining, totalTime);
  const color = getTimerColor(timeRemaining, totalTime);
  const colorHex = getTimerColorHex(color);
  
  const sizeMap = {
    small: { containerSize: 120, radius: 50, strokeWidth: 6 },
    medium: { containerSize: 200, radius: 90, strokeWidth: 8 },
    large: { containerSize: 280, radius: 130, strokeWidth: 12 },
  };
  
  const { containerSize, radius: actualRadius, strokeWidth: actualStrokeWidth } = sizeMap[size];
  const circumference = 2 * Math.PI * actualRadius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference * progress;

  return (
    <div 
      className="relative flex items-center justify-center"
      style={{ width: containerSize, height: containerSize }}
    >
      <svg
        width={containerSize}
        height={containerSize}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={containerSize / 2}
          cy={containerSize / 2}
          r={actualRadius}
          stroke="#e5e7eb"
          strokeWidth={actualStrokeWidth}
          fill="transparent"
        />
        
        {/* Progress circle */}
        <circle
          cx={containerSize / 2}
          cy={containerSize / 2}
          r={actualRadius}
          stroke={colorHex}
          strokeWidth={actualStrokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-75 ease-linear"
          style={{
            filter: isActive ? 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.4))' : 'none',
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div 
            className="font-bold transition-colors duration-300"
            style={{ 
              color: colorHex,
              fontSize: size === 'small' ? '24px' : size === 'medium' ? '36px' : '48px',
            }}
          >
            {Math.ceil(timeRemaining)}
          </div>
          <div className="text-gray-500 text-xs uppercase tracking-wide">
            秒
          </div>
        </div>
      </div>
    </div>
  );
};