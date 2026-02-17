import { API } from "@/constants";
import { Match, Player, PlayerStats } from "@/types";
import axios from "axios";

const apiClient = axios.create({
  baseURL: API.BASE_URL,
  headers: {
    "x-apisports-key": process.env.EXPO_PUBLIC_API_FOOTBALL_KEY ?? "",
  },
});

// ─── Mappers ──────────────────────────────────────────────────────────────────

const mapPosition = (pos: string): Player["position"] => {
  switch (pos?.toLowerCase()) {
    case "goalkeeper":
      return "goalkeeper";
    case "defender":
      return "defender";
    case "midfielder":
      return "midfielder";
    case "attacker":
      return "forward";
    default:
      return "midfielder";
  }
};

const mapPlayerStats = (raw: any): PlayerStats => {
  const games = raw.games ?? {};
  const tackles = raw.tackles ?? {};
  const passes = raw.passes ?? {};
  const shots = raw.shots ?? {};
  const goals = raw.goals ?? {};
  const cards = raw.cards ?? {};
  const dribbles = raw.dribbles ?? {};

  return {
    minutesPlayed: games.minutes ?? undefined,
    // Defense
    tackles: tackles.total ?? 0,
    interceptions: tackles.interceptions ?? 0,
    clearances: tackles.blocks ?? 0,
    blocks: tackles.blocks ?? 0,
    yellowCards: cards.yellow ?? 0,
    redCards: (cards.red ?? 0) + (cards.yellowred ?? 0),
    // Goalkeeping
    saves: goals.saves ?? 0,
    goalsConceded: goals.conceded ?? 0,
    // Passing
    passCompletionRate: passes.accuracy ?? 0,
    keyPasses: passes.key ?? 0,
    assists: goals.assists ?? 0,
    dispossessions: dribbles.past ?? 0,
    // Attacking
    goals: goals.total ?? 0,
    shotsOnTarget: shots.on ?? 0,
    shotsOffTarget: (shots.total ?? 0) - (shots.on ?? 0),
  };
};

// ─── API Calls ────────────────────────────────────────────────────────────────

export const fetchFixtures = async (date: string): Promise<Match[]> => {
  const res = await apiClient.get("/fixtures", {
    params: { date, timezone: "Europe/London" },
  });

  return res.data.response.map(
    (f: any): Match => ({
      id: String(f.fixture.id),
      homeTeam: {
        id: String(f.teams.home.id),
        name: f.teams.home.name,
        shortName: f.teams.home.name.substring(0, 3).toUpperCase(),
        logoUrl: f.teams.home.logo,
        primaryColor: "#FFFFFF",
      },
      awayTeam: {
        id: String(f.teams.away.id),
        name: f.teams.away.name,
        shortName: f.teams.away.name.substring(0, 3).toUpperCase(),
        logoUrl: f.teams.away.logo,
        primaryColor: "#FFFFFF",
      },
      kickoff: new Date(f.fixture.date),
      status:
        f.fixture.status.short === "FT"
          ? "finished"
          : f.fixture.status.short === "1H" || f.fixture.status.short === "2H"
            ? "live"
            : "upcoming",
      homeScore: f.goals.home ?? undefined,
      awayScore: f.goals.away ?? undefined,
      competition: f.league.name,
      round: f.league.round,
    }),
  );
};

export const fetchSquad = async (teamId: string): Promise<Player[]> => {
  const res = await apiClient.get("/players/squads", {
    params: { team: teamId },
  });

  const squad = res.data.response?.[0]?.players ?? [];
  return squad.map(
    (p: any): Player => ({
      id: String(p.id),
      name: p.name,
      team: teamId,
      position: mapPosition(p.position),
      photoUrl: p.photo,
      shirtNumber: p.number,
    }),
  );
};

export const fetchPlayerStatsForFixture = async (
  fixtureId: string,
  teamId: string,
): Promise<Map<string, PlayerStats>> => {
  const res = await apiClient.get("/fixtures/players", {
    params: { fixture: fixtureId, team: teamId },
  });

  const statsMap = new Map<string, PlayerStats>();
  const players = res.data.response?.[0]?.players ?? [];

  players.forEach((entry: any) => {
    const playerId = String(entry.player.id);
    statsMap.set(playerId, mapPlayerStats(entry.statistics?.[0] ?? {}));
  });

  return statsMap;
};

export const fetchCleanSheets = async (
  fixtureId: string,
  teamId: string,
  homeScore: number,
  awayScore: number,
  isHome: boolean,
): Promise<boolean> => {
  return isHome ? awayScore === 0 : homeScore === 0;
};
