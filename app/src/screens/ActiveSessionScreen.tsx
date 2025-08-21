import React, { useEffect, useCallback, useRef } from 'react';
import type { SessionState, ConfigurationState, IdeaState } from '../types';
import { useTimer, useSessionLifecycle } from '../hooks';
import { TimerDisplay } from '../components/timer';
import { IdeaInput, SessionProgress, SessionControls } from '../components/session';

interface ActiveSessionScreenProps {
  session: SessionState;
  configuration: ConfigurationState;
  ideas: IdeaState[];
  onAddIdea: (content: string, timeSpent: number) => void;
  onUpdateSessionTimer: (timeRemaining: number) => void;
  onUpdateIdeaTimer: (timeRemaining: number) => void;
  onEndSession: () => void;
}

export const ActiveSessionScreen: React.FC<ActiveSessionScreenProps> = ({
  session,
  configuration,
  ideas,
  onAddIdea,
  onUpdateSessionTimer,
  onUpdateIdeaTimer,
  onEndSession,
}) => {
  // Refs to avoid stale closure issues and maintain timer stability
  const ideaTimerRef = useRef<any>(null);
  const sessionTimerRef = useRef<any>(null);
  const isInitializedRef = useRef(false);
  
  // Session lifecycle management with optimized state updates
  const { throttledSessionTimerUpdate, throttledIdeaTimerUpdate, safeEndSession } = useSessionLifecycle({
    session,
    configuration,
    onUpdateSessionTimer,
    onUpdateIdeaTimer,
    onEndSession,
  });
  
  // Idea timer callback - auto-advance when time expires
  const handleIdeaTimeExpired = useCallback(() => {
    try {
      onAddIdea('', configuration.ideaTimer); // Empty idea if time runs out
      
      // Reset idea timer for next idea
      setTimeout(() => {
        if (ideaTimerRef.current && session.isActive) {
          ideaTimerRef.current.reset(configuration.ideaTimer, true);
        }
      }, 0);
    } catch (error) {
      console.error('Error handling idea time expiration:', error);
    }
  }, [onAddIdea, configuration.ideaTimer, session.isActive]);

  // Session timer (overall time limit) with throttled updates
  const sessionTimer = useTimer(session.remainingTime, {
    onComplete: safeEndSession,
    onTick: throttledSessionTimerUpdate,
    precision: 1000, // Update every second for session timer
  });

  // Idea timer (per-idea time limit) with throttled updates
  const ideaTimer = useTimer(configuration.ideaTimer, {
    onComplete: handleIdeaTimeExpired,
    onTick: throttledIdeaTimerUpdate,
    precision: 100, // More stable than 16ms, but still smooth
  });

  // Store timer references for cleanup and control
  sessionTimerRef.current = sessionTimer;
  ideaTimerRef.current = ideaTimer;

  const handleIdeaSubmit = useCallback((content: string) => {
    try {
      if (ideaTimerRef.current && session.isActive) {
        const timeSpent = configuration.ideaTimer - ideaTimerRef.current.timeRemaining;
        onAddIdea(content, timeSpent);
        
        // Reset idea timer for next idea
        setTimeout(() => {
          if (ideaTimerRef.current && session.isActive) {
            ideaTimerRef.current.reset(configuration.ideaTimer, true);
          }
        }, 0);
      }
    } catch (error) {
      console.error('Error submitting idea:', error);
    }
  }, [onAddIdea, configuration.ideaTimer, session.isActive]);

  // Initialize timers when component mounts or session becomes active
  useEffect(() => {
    if (session.isActive && !isInitializedRef.current) {
      try {
        // Reset timers to ensure proper initialization
        sessionTimer.reset(session.remainingTime, true);
        ideaTimer.reset(configuration.ideaTimer, true);
        isInitializedRef.current = true;
      } catch (error) {
        console.error('Error initializing timers:', error);
      }
    }
    
    return () => {
      if (sessionTimerRef.current) {
        sessionTimerRef.current.stop();
      }
      if (ideaTimerRef.current) {
        ideaTimerRef.current.stop();
      }
      isInitializedRef.current = false;
    };
  }, [session.isActive]);

  // Handle session completion with safe ending
  useEffect(() => {
    if (sessionTimer.timeRemaining <= 0 && session.isActive) {
      safeEndSession();
    }
  }, [sessionTimer.timeRemaining, session.isActive, safeEndSession]);

  return (
    <div className="min-h-screen bg-gray-50">
      <SessionProgress
        currentIdea={session.currentIdeaIndex}
        totalSessionTime={session.totalDuration}
        sessionTimeRemaining={sessionTimer.timeRemaining}
        ideaCount={ideas.length}
      />
      
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] p-6">
        <div className="mb-8">
          <TimerDisplay
            timeRemaining={ideaTimer.timeRemaining}
            totalTime={configuration.ideaTimer}
            isActive={ideaTimer.isActive}
            size="large"
          />
        </div>
        
        <div className="w-full max-w-2xl mb-8">
          <IdeaInput
            isActive={ideaTimer.isActive}
            onSubmit={handleIdeaSubmit}
            onTimeExpired={handleIdeaTimeExpired}
            timeRemaining={ideaTimer.timeRemaining}
            ideaIndex={session.currentIdeaIndex}
          />
        </div>
        
        <SessionControls
          onEndSession={onEndSession}
          isSessionActive={session.isActive}
        />
      </div>
    </div>
  );
};