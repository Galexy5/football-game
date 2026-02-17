import {
  CategoryScore,
  GameParticipant,
  Match,
  Player,
  UserScore,
} from "@/types";

// ─── Mock Match ───────────────────────────────────────────────────────────────

export const MOCK_MATCH: Match = {
  id: "fixture_mock_001",
  homeTeam: {
    id: "team_arsenal",
    name: "Arsenal",
    shortName: "ARS",
    logoUrl: undefined,
    primaryColor: "#EF0107",
  },
  awayTeam: {
    id: "team_liverpool",
    name: "Liverpool",
    shortName: "LIV",
    logoUrl: undefined,
    primaryColor: "#C8102E",
  },
  kickoff: new Date("2026-02-11T20:45:00"),
  status: "live",
  homeScore: 2,
  awayScore: 1,
  competition: "Premier League",
  round: "Matchday 28",
};

// ─── Mock Upcoming Fixtures ───────────────────────────────────────────────────

export const MOCK_UPCOMING: Match[] = [
  {
    id: "fixture_mock_002",
    homeTeam: {
      id: "team_mancity",
      name: "Man City",
      shortName: "MCI",
      primaryColor: "#6CABDD",
    },
    awayTeam: {
      id: "team_chelsea",
      name: "Chelsea",
      shortName: "CHE",
      primaryColor: "#034694",
    },
    kickoff: new Date("2026-02-11T17:30:00"),
    status: "upcoming",
    competition: "Premier League",
    round: "Matchday 28",
  },
  {
    id: "fixture_mock_003",
    homeTeam: {
      id: "team_spurs",
      name: "Spurs",
      shortName: "TOT",
      primaryColor: "#132257",
    },
    awayTeam: {
      id: "team_newcastle",
      name: "Newcastle",
      shortName: "NEW",
      primaryColor: "#241F20",
    },
    kickoff: new Date("2026-02-11T15:00:00"),
    status: "upcoming",
    competition: "Premier League",
    round: "Matchday 28",
  },
  {
    id: "fixture_mock_004",
    homeTeam: {
      id: "team_barca",
      name: "Barcelona",
      shortName: "BAR",
      primaryColor: "#A50044",
    },
    awayTeam: {
      id: "team_real",
      name: "Real Madrid",
      shortName: "RMA",
      primaryColor: "#FEBE10",
    },
    kickoff: new Date("2026-02-11T21:00:00"),
    status: "upcoming",
    competition: "La Liga",
    round: "Matchday 26",
  },
  {
    id: "fixture_mock_005",
    homeTeam: {
      id: "team_psg",
      name: "PSG",
      shortName: "PSG",
      primaryColor: "#004170",
    },
    awayTeam: {
      id: "team_lyon",
      name: "Lyon",
      shortName: "LYO",
      primaryColor: "#FFFFFF",
    },
    kickoff: new Date("2026-02-11T20:00:00"),
    status: "upcoming",
    competition: "Ligue 1",
    round: "Matchday 22",
  },
];

// ─── Mock Squads ──────────────────────────────────────────────────────────────

export const MOCK_SQUAD_ARSENAL: Player[] = [
  {
    id: "p1",
    name: "David Raya",
    team: "Arsenal",
    position: "goalkeeper",
    shirtNumber: 22,
  },
  {
    id: "p2",
    name: "Ben White",
    team: "Arsenal",
    position: "defender",
    shirtNumber: 4,
  },
  {
    id: "p3",
    name: "Gabriel",
    team: "Arsenal",
    position: "defender",
    shirtNumber: 6,
  },
  {
    id: "p4",
    name: "Declan Rice",
    team: "Arsenal",
    position: "midfielder",
    shirtNumber: 41,
  },
  {
    id: "p5",
    name: "Martin Ødegaard",
    team: "Arsenal",
    position: "midfielder",
    shirtNumber: 8,
  },
  {
    id: "p6",
    name: "Bukayo Saka",
    team: "Arsenal",
    position: "forward",
    shirtNumber: 7,
  },
  {
    id: "p7",
    name: "Leandro Trossard",
    team: "Arsenal",
    position: "forward",
    shirtNumber: 19,
  },
  {
    id: "p8",
    name: "Kai Havertz",
    team: "Arsenal",
    position: "forward",
    shirtNumber: 29,
  },
];

export const MOCK_SQUAD_LIVERPOOL: Player[] = [
  {
    id: "p9",
    name: "Alisson",
    team: "Liverpool",
    position: "goalkeeper",
    shirtNumber: 1,
  },
  {
    id: "p10",
    name: "Virgil van Dijk",
    team: "Liverpool",
    position: "defender",
    shirtNumber: 4,
  },
  {
    id: "p11",
    name: "Trent Alexander-Arnold",
    team: "Liverpool",
    position: "defender",
    shirtNumber: 66,
  },
  {
    id: "p12",
    name: "Alexis Mac Allister",
    team: "Liverpool",
    position: "midfielder",
    shirtNumber: 10,
  },
  {
    id: "p13",
    name: "Dominik Szoboszlai",
    team: "Liverpool",
    position: "midfielder",
    shirtNumber: 8,
  },
  {
    id: "p14",
    name: "Mohamed Salah",
    team: "Liverpool",
    position: "forward",
    shirtNumber: 11,
  },
  {
    id: "p15",
    name: "Diogo Jota",
    team: "Liverpool",
    position: "forward",
    shirtNumber: 20,
  },
  {
    id: "p16",
    name: "Darwin Núñez",
    team: "Liverpool",
    position: "forward",
    shirtNumber: 9,
  },
];

// ─── Mock Leaderboard ─────────────────────────────────────────────────────────

const makeScore = (
  userId: string,
  username: string,
  total: number,
  defense: CategoryScore,
  passing: CategoryScore,
  attacking: CategoryScore,
): UserScore => ({
  userId,
  username,
  totalPoints: total,
  defense,
  passing,
  attacking,
});

export const MOCK_LEADERBOARD: GameParticipant[] = [
  {
    userId: "u1",
    username: "Nikos",
    picks: null,
    score: makeScore(
      "u1",
      "Nikos",
      47,
      {
        category: "defense",
        points: 18,
        player: {
          id: "p10",
          name: "Virgil van Dijk",
          team: "Liverpool",
          position: "defender",
        },
        stats: {
          tackles: 3,
          interceptions: 2,
          cleanSheet: true,
          yellowCards: 1,
        },
        breakdown: [
          { label: "Tackles", value: 3, count: 3, total: 9 },
          { label: "Interceptions", value: 3, count: 2, total: 6 },
          { label: "Clean Sheet", value: 8, count: 1, total: 8 },
          { label: "Yellow Card", value: -4, count: 1, total: -4 },
        ],
      },
      {
        category: "passing",
        points: 14,
        player: {
          id: "p5",
          name: "Martin Ødegaard",
          team: "Arsenal",
          position: "midfielder",
        },
        stats: {
          passCompletionRate: 91,
          keyPasses: 3,
          assists: 1,
          dispossessions: 1,
        },
        breakdown: [
          { label: "Pass 91% (90%+)", value: 6, count: 1, total: 6 },
          { label: "Key Passes", value: 2, count: 3, total: 6 },
          { label: "Assist", value: 5, count: 1, total: 5 },
          { label: "Dispossessed", value: -2, count: 1, total: -2 },
        ],
      },
      {
        category: "attacking",
        points: 15,
        player: {
          id: "p6",
          name: "Bukayo Saka",
          team: "Arsenal",
          position: "forward",
        },
        stats: {
          goals: 1,
          shotsOnTarget: 2,
          shotsOnPost: 1,
          assists: 1,
          shotsOffTarget: 2,
        },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shots on Target", value: 2, count: 2, total: 4 },
          { label: "Shot on Post", value: 3, count: 1, total: 3 },
          { label: "Assist", value: 4, count: 1, total: 4 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u2",
    username: "Kostas",
    picks: null,
    score: makeScore(
      "u2",
      "Kostas",
      38,
      {
        category: "defense",
        points: 16,
        player: {
          id: "p1",
          name: "David Raya",
          team: "Arsenal",
          position: "goalkeeper",
        },
        stats: { saves: 4, cleanSheet: true, goalsConceded: 1 },
        breakdown: [
          { label: "Saves", value: 3, count: 4, total: 12 },
          { label: "Clean Sheet", value: 8, count: 1, total: 8 },
          { label: "Goal Conceded", value: -3, count: 1, total: -3 },
        ],
      },
      {
        category: "passing",
        points: 11,
        player: {
          id: "p11",
          name: "Trent Alexander-Arnold",
          team: "Liverpool",
          position: "defender",
        },
        stats: {
          passCompletionRate: 88,
          keyPasses: 2,
          assists: 1,
          dispossessions: 1,
        },
        breakdown: [
          { label: "Pass 88% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Assist", value: 5, count: 1, total: 5 },
          { label: "Dispossessed", value: -2, count: 1, total: -2 },
        ],
      },
      {
        category: "attacking",
        points: 11,
        player: {
          id: "p14",
          name: "Mohamed Salah",
          team: "Liverpool",
          position: "forward",
        },
        stats: {
          goals: 1,
          shotsOnTarget: 1,
          shotsOffTarget: 2,
          penaltiesMissed: 1,
        },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot on Target", value: 2, count: 1, total: 2 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Penalty Missed", value: -4, count: 1, total: -4 },
        ],
      },
    ),
  },
  {
    userId: "u3",
    username: "Giorgos",
    picks: null,
    score: makeScore(
      "u3",
      "Giorgos",
      29,
      {
        category: "defense",
        points: 9,
        player: {
          id: "p3",
          name: "Gabriel",
          team: "Arsenal",
          position: "defender",
        },
        stats: { tackles: 2, interceptions: 1, yellowCards: 1, ownGoals: 1 },
        breakdown: [
          { label: "Tackles", value: 3, count: 2, total: 6 },
          { label: "Interceptions", value: 3, count: 1, total: 3 },
          { label: "Yellow Card", value: -4, count: 1, total: -4 },
          { label: "Own Goal", value: -5, count: 1, total: -5 },
        ],
      },
      {
        category: "passing",
        points: 12,
        player: {
          id: "p4",
          name: "Declan Rice",
          team: "Arsenal",
          position: "midfielder",
        },
        stats: {
          passCompletionRate: 86,
          keyPasses: 2,
          assists: 1,
          dispossessions: 1,
        },
        breakdown: [
          { label: "Pass 86% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Assist", value: 5, count: 1, total: 5 },
          { label: "Dispossessed", value: -2, count: 1, total: -2 },
        ],
      },
      {
        category: "attacking",
        points: 8,
        player: {
          id: "p16",
          name: "Darwin Núñez",
          team: "Liverpool",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 3, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 3, total: -3 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u4",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u4",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u5",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u5",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u6",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u6",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u7",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u7",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u8",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u8",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u9",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u9",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u10",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u10",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
  {
    userId: "u11",
    username: "Petros",
    picks: null,
    score: makeScore(
      "u11",
      "Petros",
      21,
      {
        category: "defense",
        points: 7,
        player: {
          id: "p9",
          name: "Alisson",
          team: "Liverpool",
          position: "goalkeeper",
        },
        stats: { saves: 2, goalsConceded: 2 },
        breakdown: [
          { label: "Saves", value: 3, count: 2, total: 6 },
          { label: "Goal Conceded", value: -3, count: 2, total: -6 },
        ],
      },
      {
        category: "passing",
        points: 8,
        player: {
          id: "p12",
          name: "Alexis Mac Allister",
          team: "Liverpool",
          position: "midfielder",
        },
        stats: { passCompletionRate: 83, keyPasses: 2, dispossessions: 2 },
        breakdown: [
          { label: "Pass 83% (80-89%)", value: 4, count: 1, total: 4 },
          { label: "Key Passes", value: 2, count: 2, total: 4 },
          { label: "Dispossessed", value: -2, count: 2, total: -4 },
        ],
      },
      {
        category: "attacking",
        points: 6,
        player: {
          id: "p8",
          name: "Kai Havertz",
          team: "Arsenal",
          position: "forward",
        },
        stats: { goals: 1, shotsOffTarget: 2, shotsBlocked: 2 },
        breakdown: [
          { label: "Goal", value: 6, count: 1, total: 6 },
          { label: "Shot off Target", value: -1, count: 2, total: -2 },
          { label: "Shot Blocked", value: -1, count: 2, total: -2 },
        ],
      },
    ),
  },
];

// ─── Mock History ─────────────────────────────────────────────────────────────

export const MOCK_HISTORY = [
  {
    id: "g1",
    home: "Man City",
    away: "Chelsea",
    score: "3-1",
    date: "Feb 8",
    rank: 1,
    pts: 52,
    players: 4,
  },
  {
    id: "g2",
    home: "Arsenal",
    away: "Man Utd",
    score: "2-0",
    date: "Feb 1",
    rank: 2,
    pts: 41,
    players: 4,
  },
  {
    id: "g3",
    home: "Liverpool",
    away: "Spurs",
    score: "4-2",
    date: "Jan 25",
    rank: 1,
    pts: 63,
    players: 3,
  },
  {
    id: "g4",
    home: "Chelsea",
    away: "Newcastle",
    score: "1-1",
    date: "Jan 18",
    rank: 3,
    pts: 28,
    players: 4,
  },
];
