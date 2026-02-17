// ─── Player & Stats ──────────────────────────────────────────────────────────

export type Category = "defense" | "passing" | "attacking";

export type PlayerPosition =
  | "goalkeeper"
  | "defender"
  | "midfielder"
  | "forward";

export interface Player {
  id: string;
  name: string;
  team: string;
  position: PlayerPosition;
  photoUrl?: string;
  shirtNumber?: number;
}

// ─── Picks ───────────────────────────────────────────────────────────────────

export interface Pick {
  player: Player;
  categories: Category[]; // 1 or 2 categories
}

export interface UserPicks {
  userId: string;
  gameId: string;
  defense: Player | null;
  passing: Player | null;
  attacking: Player | null;
  submittedAt?: Date;
}

// ─── Scoring ─────────────────────────────────────────────────────────────────

export interface PlayerStats {
  // Defense - Outfield
  tackles?: number;
  interceptions?: number;
  clearances?: number;
  blocks?: number;
  yellowCards?: number;
  redCards?: number;
  ownGoals?: number;
  // Defense - Goalkeeper
  saves?: number;
  penaltySaves?: number;
  cleanSheet?: boolean;
  goalsConceded?: number;
  // Passing
  passCompletionRate?: number; // 0-100
  keyPasses?: number;
  assists?: number;
  dispossessions?: number;
  // Attacking
  goals?: number;
  shotsOnTarget?: number;
  shotsOnPost?: number;
  shotsOffTarget?: number;
  shotsBlocked?: number;
  penaltiesMissed?: number;
  // Meta
  minutesPlayed?: number;
}

export interface CategoryScore {
  category: Category;
  player: Player;
  stats: PlayerStats;
  points: number;
  breakdown: ScoreBreakdownItem[];
}

export interface ScoreBreakdownItem {
  label: string;
  value: number;
  count: number;
  total: number;
}

export interface UserScore {
  userId: string;
  username: string;
  totalPoints: number;
  defense: CategoryScore | null;
  passing: CategoryScore | null;
  attacking: CategoryScore | null;
}

// ─── Game / Match ─────────────────────────────────────────────────────────────

export type GameStatus = "upcoming" | "live" | "finished";

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  kickoff: Date;
  status: GameStatus;
  homeScore?: number;
  awayScore?: number;
  competition: string;
  round?: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logoUrl?: string;
  primaryColor: string;
}

export interface Game {
  id: string;
  match: Match;
  participants: GameParticipant[];
  createdBy: string;
  createdAt: Date;
  status: GameStatus;
}

export interface GameParticipant {
  userId: string;
  username: string;
  picks: UserPicks | null;
  score: UserScore | null;
}

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  username: string;
  avatarUrl?: string;
  stats: UserGameStats;
}

export interface UserGameStats {
  gamesPlayed: number;
  wins: number;
  totalPoints: number;
  bestScore: number;
  currentStreak: number;
}

// ─── Scoring Config (fully configurable) ─────────────────────────────────────

export interface ScoringConfig {
  defense: {
    outfield: {
      tackle: number;
      interception: number;
      clearance: number;
      block: number;
      yellowCard: number;
      redCard: number;
      ownGoal: number;
    };
    goalkeeper: {
      save: number;
      penaltySave: number;
      cleanSheet: number;
      goalConceded: number;
    };
  };
  passing: {
    completionRate: {
      tier1: { min: number; points: number }; // 90%+
      tier2: { min: number; points: number }; // 80-89%
      tier3: { min: number; points: number }; // 70-79%
      tier4: { points: number }; // below 70%
    };
    keyPass: number;
    assist: number;
    dispossession: number;
  };
  attacking: {
    goal: number;
    shotOnTarget: number;
    shotOnPost: number;
    shotOffTarget: number;
    shotBlocked: number;
    assist: number;
    penaltyMissed: number;
  };
  rules: {
    earlySubstitutionCutoff: number; // minutes
    earlySubstitutionMultiplier: number; // 0.5 = halved
  };
}
