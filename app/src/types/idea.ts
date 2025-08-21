export interface Idea {
  id: string;
  content: string;
  timeSpent: number;
  timestamp: number;
  completed: boolean;
}

export interface IdeaInputProps {
  isActive: boolean;
  onSubmit: (idea: string) => void;
  onTimeExpired: () => void;
  timeRemaining: number;
  ideaIndex: number;
  placeholder?: string;
  maxLength?: number;
}

export interface IdeaListProps {
  ideas: Idea[];
  showTimings?: boolean;
  showIndex?: boolean;
}

export interface IdeaItemProps {
  idea: Idea;
  index: number;
  showTiming?: boolean;
}