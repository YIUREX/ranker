export interface Player {
  id: string;
  name: string;
  score: number;
  addedAt: number;
}

export interface RankingAnalysis {
  summary: string;
  mvpComment: string;
  encouragement: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}