import { useState, useEffect, useRef, useCallback } from 'react';
import type { TimerState } from '../types';

interface UseTimerOptions {
  onComplete?: () => void;
  onTick?: (timeRemaining: number) => void;
  precision?: number; // Update frequency in milliseconds (default: 16ms for 60fps)
}

export const useTimer = (
  duration: number,
  options: UseTimerOptions = {}
) => {
  const { onComplete, onTick, precision = 16 } = options;
  
  const [timerState, setTimerState] = useState<TimerState>({
    timeRemaining: duration,
    isActive: false,
    isPaused: false,
    totalDuration: duration,
  });

  const startTimeRef = useRef<number>(0);
  const endTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);
  const lastUpdateRef = useRef<number>(0);

  const updateTimer = useCallback(() => {
    const now = Date.now();
    
    // Throttle updates to specified precision
    if (now - lastUpdateRef.current < precision) {
      animationFrameRef.current = requestAnimationFrame(updateTimer);
      return;
    }
    
    lastUpdateRef.current = now;
    const remaining = Math.max(0, endTimeRef.current - now);
    const timeRemaining = remaining / 1000;

    setTimerState(prev => ({
      ...prev,
      timeRemaining,
    }));

    onTick?.(timeRemaining);

    if (remaining <= 0) {
      setTimerState(prev => ({
        ...prev,
        isActive: false,
        timeRemaining: 0,
      }));
      onComplete?.();
    } else {
      animationFrameRef.current = requestAnimationFrame(updateTimer);
    }
  }, [onComplete, onTick, precision]);

  const start = useCallback(() => {
    setTimerState(prev => {
      const now = Date.now();
      startTimeRef.current = now;
      endTimeRef.current = now + (prev.timeRemaining * 1000);
      
      animationFrameRef.current = requestAnimationFrame(updateTimer);
      
      return {
        ...prev,
        isActive: true,
        isPaused: false,
      };
    });
  }, [updateTimer]);

  const pause = useCallback(() => {
    cancelAnimationFrame(animationFrameRef.current);
    setTimerState(prev => ({
      ...prev,
      isActive: false,
      isPaused: true,
    }));
  }, []);

  const resume = useCallback(() => {
    setTimerState(prev => {
      if (prev.isPaused) {
        const now = Date.now();
        endTimeRef.current = now + (prev.timeRemaining * 1000);
        
        animationFrameRef.current = requestAnimationFrame(updateTimer);
        
        return {
          ...prev,
          isActive: true,
          isPaused: false,
        };
      }
      return prev;
    });
  }, [updateTimer]);

  const reset = useCallback((newDuration?: number, autoStart = false) => {
    cancelAnimationFrame(animationFrameRef.current);
    const resetDuration = newDuration ?? duration;
    
    setTimerState({
      timeRemaining: resetDuration,
      isActive: autoStart,
      isPaused: false,
      totalDuration: resetDuration,
    });

    if (autoStart) {
      const now = Date.now();
      startTimeRef.current = now;
      endTimeRef.current = now + (resetDuration * 1000);
      animationFrameRef.current = requestAnimationFrame(updateTimer);
    }
  }, [duration, updateTimer]);

  const stop = useCallback(() => {
    cancelAnimationFrame(animationFrameRef.current);
    setTimerState(prev => ({
      ...prev,
      isActive: false,
      isPaused: false,
    }));
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return {
    ...timerState,
    start,
    pause,
    resume,
    reset,
    stop,
  };
};