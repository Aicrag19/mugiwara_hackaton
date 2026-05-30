export interface Participante {
  idParticipant: string;
  name: string;
  quinielaSubmitted: boolean;
  photoUrl?: string | null;
}

export interface Partido {
  idMatch: string;
  homeTeam: string;
  awayTeam: string;
  phase: 'octavos' | 'cuartos' | 'semifinal' | 'final';
}

export interface EnvioQuiniela {
  idParticipant: string;
  predictions: {
    [idMatch: string]: string;
  };
}

export interface VistaPrediccion {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  userPrediction: string;
  realWinner: string | null;
  isCorrect: boolean | null;
}

export interface RankingEquipo {
  participantName: string;
  score: number;
}

export interface RankingGlobal {
  teamName: string;
  participantName: string;
  score: number;
}
export interface LeaderboardItem {
  name: string;
  points: number;
}

export interface ViewResultsProps {
  teamToken: string;
}
