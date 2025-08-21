import type { IdeaState, SessionStatistics } from '../types';

export const calculateSessionStatistics = (
  ideas: IdeaState[],
  sessionDuration: number,
  startTime: number,
  endTime: number
): SessionStatistics => {
  const completedIdeas = ideas.filter(idea => idea.completed);
  const totalTimeSpent = endTime - startTime;
  
  return {
    totalIdeas: completedIdeas.length,
    totalTimeSpent: totalTimeSpent / 1000, // Convert to seconds
    averageTimePerIdea: completedIdeas.length > 0 
      ? completedIdeas.reduce((sum, idea) => sum + idea.timeSpent, 0) / completedIdeas.length 
      : 0,
    completionRate: ideas.length > 0 ? completedIdeas.length / ideas.length : 0,
    sessionDuration: sessionDuration,
  };
};

export const generateSessionSummary = (statistics: SessionStatistics): string[] => {
  const summary = [
    `Generated ${statistics.totalIdeas} ideas`,
    `Session lasted ${Math.round(statistics.totalTimeSpent / 60)} minutes`,
    `Average ${Math.round(statistics.averageTimePerIdea)} seconds per idea`,
  ];
  
  if (statistics.completionRate < 1) {
    summary.push(`${Math.round(statistics.completionRate * 100)}% completion rate`);
  }
  
  return summary;
};

export const validateIdeaContent = (content: string): boolean => {
  return content.trim().length > 0;
};