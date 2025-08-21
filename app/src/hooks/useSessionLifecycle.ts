import { useCallback, useRef } from 'react';
import type { SessionState, ConfigurationState } from '../types';

interface UseSessionLifecycleProps {
  session: SessionState;
  configuration: ConfigurationState;
  onUpdateSessionTimer: (timeRemaining: number) => void;
  onUpdateIdeaTimer: (timeRemaining: number) => void;
  onEndSession: () => void;
}

/**
 * Custom hook to manage session lifecycle and timer coordination
 * Reduces redundant state updates and improves timer synchronization
 */
export const useSessionLifecycle = ({
  session,
  configuration,
  onUpdateSessionTimer,
  onUpdateIdeaTimer,
  onEndSession,
}: UseSessionLifecycleProps) => {
  const lastSessionUpdateRef = useRef<number>(0);
  const lastIdeaUpdateRef = useRef<number>(0);
  
  // Throttled session timer update to reduce redundant state changes
  const throttledSessionTimerUpdate = useCallback((timeRemaining: number) => {
    const now = Date.now();
    const timeSinceLastUpdate = now - lastSessionUpdateRef.current;
    
    // Update at most once per second for session timer
    if (timeSinceLastUpdate >= 1000 || timeRemaining <= 0) {
      lastSessionUpdateRef.current = now;
      onUpdateSessionTimer(timeRemaining);
    }
  }, [onUpdateSessionTimer]);

  // More frequent updates for idea timer (for smooth UI)
  const throttledIdeaTimerUpdate = useCallback((timeRemaining: number) => {
    const now = Date.now();
    const timeSinceLastUpdate = now - lastIdeaUpdateRef.current;
    
    // Update at most 10 times per second for idea timer
    if (timeSinceLastUpdate >= 100 || timeRemaining <= 0) {
      lastIdeaUpdateRef.current = now;
      onUpdateIdeaTimer(timeRemaining);
    }
  }, [onUpdateIdeaTimer]);

  // Safe session end handler with duplicate prevention
  const safeEndSession = useCallback(() => {
    if (session.isActive) {
      try {
        onEndSession();
      } catch (error) {
        console.error('Error ending session safely:', error);
      }
    }
  }, [session.isActive, onEndSession]);

  return {
    throttledSessionTimerUpdate,
    throttledIdeaTimerUpdate,
    safeEndSession,
  };
};