import React from 'react';
import { formatTime } from '../../utils/timerUtils';

interface SessionProgressProps {
  currentIdea: number;
  totalSessionTime: number;
  sessionTimeRemaining: number;
  ideaCount: number;
}

export const SessionProgress: React.FC<SessionProgressProps> = ({
  currentIdea,
  totalSessionTime,
  sessionTimeRemaining,
  ideaCount,
}) => {
  const sessionProgress = ((totalSessionTime - sessionTimeRemaining) / totalSessionTime) * 100;
  const formattedTimeRemaining = formatTime(sessionTimeRemaining, 'minutes:seconds');

  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center space-x-6">
            <div className="text-sm font-medium text-gray-700">
              アイデア {currentIdea + 1}
            </div>
            <div className="text-sm text-gray-500">
              {ideaCount}個のアイデアを生成
            </div>
          </div>
          
          <div className="text-sm font-medium text-gray-700">
残り {formattedTimeRemaining}
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${Math.max(0, Math.min(100, sessionProgress))}%` }}
          />
        </div>
      </div>
    </div>
  );
};