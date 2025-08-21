import React, { useState, useRef, useEffect } from 'react';
import type { IdeaInputProps } from '../../types';
import { Button } from '../ui';

export const IdeaInput: React.FC<IdeaInputProps> = ({
  isActive,
  onSubmit,
  onTimeExpired,
  timeRemaining,
  ideaIndex,
  placeholder = "アイデアを入力してください...",
  maxLength = 200,
}) => {
  const [idea, setIdea] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive, ideaIndex]);

  useEffect(() => {
    if (timeRemaining <= 0) {
      onTimeExpired();
    }
  }, [timeRemaining, onTimeExpired]);

  const handleSubmit = () => {
    onSubmit(idea.trim()); // 空でも送信してタイマーをリセット
    setIdea('');
    // 入力欄をクリア後、フォーカスを維持
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isTimeRunningOut = timeRemaining <= 3;
  const isDisabled = !isActive || timeRemaining <= 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-lg font-medium text-gray-700">
アイデア #{ideaIndex + 1}
          </label>
          <div className="text-sm text-gray-500">
            {idea.length}/{maxLength}
          </div>
        </div>
        
        <textarea
          ref={inputRef}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          placeholder={isDisabled ? "時間終了！" : placeholder}
          maxLength={maxLength}
          className={`w-full h-32 p-4 border-2 rounded-lg resize-none focus:outline-none transition-all duration-300 ${
            isDisabled
              ? 'border-gray-300 bg-gray-100 text-gray-500'
              : isTimeRunningOut
              ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-2 focus:ring-red-500'
              : 'border-blue-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
          }`}
          style={{
            fontSize: '18px',
            lineHeight: '1.5',
          }}
        />
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          {isActive ? 'Enterキーで次へ進む（空でもOK）' : '次のアイデアを待機中...'}
        </div>
        
        <Button
          onClick={handleSubmit}
          disabled={isDisabled}
          className="ml-4"
        >
次へ進む
        </Button>
      </div>
    </div>
  );
};