import React from 'react';
import type { IdeaListProps, IdeaItemProps } from '../../types';
import { Card } from '../ui';

const IdeaItem: React.FC<IdeaItemProps> = ({ idea, index, showTiming = true }) => {
  return (
    <Card className="mb-3 p-4">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-800 text-sm font-medium rounded-full mr-3">
              {index + 1}
            </span>
            {showTiming && (
              <span className="text-xs text-gray-500">
                {Math.round(idea.timeSpent)}s
              </span>
            )}
          </div>
          <p className="text-gray-900 leading-relaxed">
            {idea.content || <em className="text-gray-400">アイデアが入力されていません</em>}
          </p>
        </div>
        
        {idea.completed && (
          <div className="ml-4">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
✓ 完了
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};

export const IdeaList: React.FC<IdeaListProps> = ({
  ideas,
  showTimings = true,
}) => {
  if (ideas.length === 0) {
    return (
      <Card className="text-center py-8">
        <p className="text-gray-500">このセッションではアイデアが生成されませんでした。</p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {ideas.map((idea, index) => (
        <IdeaItem
          key={idea.id}
          idea={idea}
          index={index}
          showTiming={showTimings}
        />
      ))}
    </div>
  );
};