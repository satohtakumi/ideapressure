export type ScreenType = 'configuration' | 'active' | 'results';

export interface AppState {
  screen: ScreenType;
  session: SessionState;
  configuration: ConfigurationState;
  ideas: IdeaState[];
}

export interface SessionState {
  isActive: boolean;
  totalDuration: number; // in seconds
  remainingTime: number;
  currentIdeaIndex: number;
  currentIdeaTimeRemaining: number;
  startTime: number;
  endTime: number | null;
  isPaused: boolean;
}

export interface ConfigurationState {
  sessionDuration: number; // in minutes
  ideaTimer: number; // in seconds
}

export interface IdeaState {
  id: string;
  content: string;
  timeSpent: number;
  timestamp: number;
  completed: boolean;
}

export interface SessionStatistics {
  totalIdeas: number;
  totalTimeSpent: number;
  averageTimePerIdea: number;
  completionRate: number;
  sessionDuration: number;
}