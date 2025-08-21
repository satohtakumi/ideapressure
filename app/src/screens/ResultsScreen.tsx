import React from 'react';
import type { SessionState, IdeaState, SessionStatistics } from '../types';
import { Card, Button } from '../components/ui';
import { IdeaList } from '../components/session/IdeaList';
import { calculateSessionStatistics, generateSessionSummary } from '../utils/sessionUtils';

interface ResultsScreenProps {
  session: SessionState;
  ideas: IdeaState[];
  onNewSession: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  session,
  ideas,
  onNewSession,
}) => {
  const statistics: SessionStatistics = calculateSessionStatistics(
    ideas,
    session.totalDuration,
    session.startTime,
    session.endTime || Date.now()
  );

  const summaryPoints = generateSessionSummary(statistics);
  const completedIdeas = ideas.filter(idea => idea.completed && idea.content.trim().length > 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">セッション完了！ 🎉</h1>
          <p className="text-gray-600">
            ブレインストーミングセッションでの成果です
          </p>
        </div>

        {/* Statistics */}
        <Card className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">セッション概要</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {statistics.totalIdeas}
              </div>
              <div className="text-sm text-gray-600">生成アイデア数</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {Math.round(statistics.totalTimeSpent / 60)}
              </div>
              <div className="text-sm text-gray-600">アクティブ時間（分）</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {Math.round(statistics.averageTimePerIdea)}
              </div>
              <div className="text-sm text-gray-600">平均秒数/アイデア</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {Math.round(statistics.completionRate * 100)}%
              </div>
              <div className="text-sm text-gray-600">完了率</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <ul className="text-sm text-gray-600 space-y-1">
              {summaryPoints.map((point, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Ideas List */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">あなたのアイデア</h2>
            <div className="text-sm text-gray-500">
{ideas.length}件中 {completedIdeas.length}件が内容あり
            </div>
          </div>
          
          <IdeaList ideas={ideas} />
        </div>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button
            onClick={onNewSession}
            size="large"
            className="px-8"
          >
新しいセッションを開始
          </Button>
          
          <Button
            variant="secondary"
            size="large"
            onClick={() => {
              const content = ideas
                .filter(idea => idea.content.trim())
                .map((idea, index) => `${index + 1}. ${idea.content}`)
                .join('\n');
              
              navigator.clipboard.writeText(content).then(() => {
                alert('アイデアをクリップボードにコピーしました！');
              });
            }}
          >
アイデアをコピー
          </Button>
        </div>

        {/* Encouragement */}
        {statistics.totalIdeas > 0 && (
          <Card className="mt-8 text-center bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">お疑れ様でした！</h3>
            <p className="text-blue-700 text-sm">
              {statistics.totalIdeas >= 10 
                ? "素晴らしい創造力です！短時間でたくさんのアイデアを生み出しました。"
                : statistics.totalIdeas >= 5
                ? "良いペースです！集中力を維持してアイデアを生み出しました。"
                : "どんなアイデアでも大切です！練習を続けてブレインストーミング速度を向上させましょう。"}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};