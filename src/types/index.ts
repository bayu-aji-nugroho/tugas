export interface Question {
  id: number;
  text: string;
  options: {
    key: string;
    label: string;
  }[];
  answer: string;
}

export interface LearningIdentity {
  grade: string;
  subject: string;
  topic: string;
  duration: string;
}

export interface LearningObjective {
  icon: string;
  text: string;
}

export type PageId = 0 | 1 | 2 | 3 | 4;

export interface AppState {
  currentPage: PageId;
  answers: Record<number, string>;
  submitted: boolean;
}
