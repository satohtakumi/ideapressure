import { useState, useCallback } from 'react';
import type { AppState, ScreenType, SessionState, ConfigurationState, IdeaState } from '../types';

const initialConfiguration: ConfigurationState = {
  sessionDuration: 10, // 10 minutes default
  ideaTimer: 30, // 30 seconds default
};

const initialSession: SessionState = {
  isActive: false,
  totalDuration: 0,
  remainingTime: 0,
  currentIdeaIndex: 0,
  currentIdeaTimeRemaining: 0,
  startTime: 0,
  endTime: null,
  isPaused: false,
};

const initialState: AppState = {
  screen: 'configuration',
  session: initialSession,
  configuration: initialConfiguration,
  ideas: [],
};

export const useSessionState = () => {
  const [state, setState] = useState<AppState>(initialState);

  const setScreen = useCallback((screen: ScreenType) => {
    setState(prev => ({ ...prev, screen }));
  }, []);

  const updateConfiguration = useCallback((config: Partial<ConfigurationState>) => {
    try {
      // Validate configuration values
      const validatedConfig: Partial<ConfigurationState> = {};
      
      if (config.sessionDuration !== undefined) {
        const duration = Math.max(1, Math.min(60, Number(config.sessionDuration) || 10));
        validatedConfig.sessionDuration = duration;
      }
      
      if (config.ideaTimer !== undefined) {
        const timer = Math.max(5, Math.min(120, Number(config.ideaTimer) || 30));
        validatedConfig.ideaTimer = timer;
      }

      setState(prev => ({
        ...prev,
        configuration: { ...prev.configuration, ...validatedConfig },
      }));
    } catch (error) {
      console.error('Error updating configuration:', error);
    }
  }, []);

  const startSession = useCallback(() => {
    const now = Date.now();
    
    setState(prev => {
      const totalDuration = prev.configuration.sessionDuration * 60; // Convert to seconds
      
      return {
        ...prev,
        screen: 'active',
        session: {
          ...prev.session,
          isActive: true,
          totalDuration,
          remainingTime: totalDuration,
          currentIdeaIndex: 0,
          currentIdeaTimeRemaining: prev.configuration.ideaTimer,
          startTime: now,
          endTime: null,
          isPaused: false,
        },
        ideas: [], // Reset ideas for new session
      };
    });
  }, []);

  const endSession = useCallback(() => {
    setState(prev => ({
      ...prev,
      screen: 'results',
      session: {
        ...prev.session,
        isActive: false,
        endTime: Date.now(),
      },
    }));
  }, []);

  const addIdea = useCallback((content: string, timeSpent: number) => {
    try {
      // Validate inputs
      if (typeof timeSpent !== 'number' || timeSpent < 0) {
        console.warn('Invalid timeSpent value:', timeSpent);
        timeSpent = 0;
      }

      const idea: IdeaState = {
        id: `idea-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        content: content.trim(),
        timeSpent,
        timestamp: Date.now(),
        completed: content.trim().length > 0,
      };

      setState(prev => ({
        ...prev,
        ideas: [...prev.ideas, idea],
        session: {
          ...prev.session,
          currentIdeaIndex: prev.session.currentIdeaIndex + 1,
          currentIdeaTimeRemaining: prev.configuration.ideaTimer,
        },
      }));
    } catch (error) {
      console.error('Error adding idea:', error);
    }
  }, []);

  const updateSessionTimer = useCallback((remainingTime: number) => {
    try {
      if (typeof remainingTime !== 'number' || remainingTime < 0) {
        return; // Ignore invalid timer updates
      }
      
      setState(prev => ({
        ...prev,
        session: {
          ...prev.session,
          remainingTime: Math.max(0, remainingTime),
        },
      }));
    } catch (error) {
      console.error('Error updating session timer:', error);
    }
  }, []);

  const updateIdeaTimer = useCallback((timeRemaining: number) => {
    try {
      if (typeof timeRemaining !== 'number' || timeRemaining < 0) {
        return; // Ignore invalid timer updates
      }
      
      setState(prev => ({
        ...prev,
        session: {
          ...prev.session,
          currentIdeaTimeRemaining: Math.max(0, timeRemaining),
        },
      }));
    } catch (error) {
      console.error('Error updating idea timer:', error);
    }
  }, []);

  const resetToConfiguration = useCallback(() => {
    setState(prev => ({
      ...prev,
      screen: 'configuration',
      session: initialSession,
      ideas: [],
    }));
  }, []);

  return {
    state,
    setScreen,
    updateConfiguration,
    startSession,
    endSession,
    addIdea,
    updateSessionTimer,
    updateIdeaTimer,
    resetToConfiguration,
  };
};