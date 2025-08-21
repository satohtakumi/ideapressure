import React, { useState } from 'react';
import { Card, Button } from '../components/ui';
import type { ConfigurationState } from '../types';

interface ConfigurationScreenProps {
  configuration: ConfigurationState;
  onConfigUpdate: (config: Partial<ConfigurationState>) => void;
  onStartSession: () => void;
}

export const ConfigurationScreen: React.FC<ConfigurationScreenProps> = ({
  configuration,
  onConfigUpdate,
  onStartSession,
}) => {
  const [sessionDuration, setSessionDuration] = useState(configuration.sessionDuration);
  const [ideaTimer, setIdeaTimer] = useState(configuration.ideaTimer);

  const handleStartSession = () => {
    onConfigUpdate({
      sessionDuration,
      ideaTimer,
    });
    onStartSession();
  };

  const sessionDurationOptions = [5, 10, 15, 20, 30];
  const ideaTimerOptions = [10, 15, 20, 30, 45, 60];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">アイデアプレッシャー</h1>
          <p className="text-gray-600">
            時間制限によるプレッシャーでアイデア創出力を向上させよう
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              セッション時間
            </label>
            <div className="grid grid-cols-3 gap-2">
              {sessionDurationOptions.map((duration) => (
                <button
                  key={duration}
                  onClick={() => setSessionDuration(duration)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                    sessionDuration === duration
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {duration}min
                </button>
              ))}
            </div>
            <div className="mt-2">
              <input
                type="number"
                value={sessionDuration}
                onChange={(e) => setSessionDuration(Number(e.target.value))}
                min="1"
                max="60"
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
                placeholder="カスタム分数"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              アイデア毎の制限時間
            </label>
            <div className="grid grid-cols-3 gap-2">
              {ideaTimerOptions.map((timer) => (
                <button
                  key={timer}
                  onClick={() => setIdeaTimer(timer)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                    ideaTimer === timer
                      ? 'bg-green-600 text-white border-green-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {timer}s
                </button>
              ))}
            </div>
            <div className="mt-2">
              <input
                type="number"
                value={ideaTimer}
                onChange={(e) => setIdeaTimer(Number(e.target.value))}
                min="5"
                max="120"
                className="w-full p-2 border border-gray-300 rounded-md text-sm"
                placeholder="カスタム秒数"
              />
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">セッション概要</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <div>合計時間: <span className="font-medium">{sessionDuration}分</span></div>
              <div>アイデア毎: <span className="font-medium">{ideaTimer}秒</span></div>
              <div>
                最大アイデア数: <span className="font-medium">
                  約{Math.floor((sessionDuration * 60) / ideaTimer)}個
                </span>
              </div>
            </div>
          </div>

          <Button
            onClick={handleStartSession}
            size="large"
            fullWidth
            className="mt-6"
          >
ブレインストーミング開始
          </Button>
        </div>
      </Card>
    </div>
  );
};