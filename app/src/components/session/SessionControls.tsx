import React from 'react';
import { Button } from '../ui';

interface SessionControlsProps {
  onEndSession: () => void;
  isSessionActive: boolean;
}

export const SessionControls: React.FC<SessionControlsProps> = ({
  onEndSession,
  isSessionActive,
}) => {
  return (
    <div className="flex justify-center">
      <Button
        variant="danger"
        size="small"
        onClick={onEndSession}
        disabled={!isSessionActive}
      >
セッション終了
      </Button>
    </div>
  );
};