export interface Organelle {
  id: string;
  name: string;
  description: string;
  position: [number, number, number];
  color: string;
}

export type CellType = 'animal' | 'plant' | 'neuron' | 'rbc' | 'wbc' | 'stem' | 'cancer';

export interface CellData {
  type: CellType;
  organelles: Organelle[];
}

export interface FailureEffect {
  title: string;
  cell: string;
  tissue: string;
  organ: string;
  organism: string;
  example?: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export type AppState = 'landing' | 'dashboard' | 'explorer' | 'notes' | 'quiz' | 'tutor' | 'processes';
