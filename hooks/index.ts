import {
  fetchFixtures,
  fetchPlayerStatsForFixture,
  fetchSquad,
} from "@/services/footballApis";
import {
  calculateCategoryScore,
  calculateTotalScore,
} from "@/services/scoringEngine";
import { useConfigStore, useGameStore, useUserStore } from "@/store";
import { GameParticipant, UserPicks } from "@/types";

import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";

// ─── Fixtures ─────────────────────────────────────────────────────────────────

export const useFixtures = (date: Date) => {
  const dateStr = format(date, "yyyy-MM-dd");
  return useQuery({
    queryKey: ["fixtures", dateStr],
    queryFn: () => fetchFixtures(dateStr),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// ─── Squad ────────────────────────────────────────────────────────────────────

export const useSquad = (teamId: string | undefined) => {
  return useQuery({
    queryKey: ["squad", teamId],
    queryFn: () => fetchSquad(teamId!),
    enabled: !!teamId,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

// ─── Score Calculator ─────────────────────────────────────────────────────────

export const useCalculateScores = (gameId: string) => {
  const { games, updateParticipantScore } = useGameStore();
  const { scoringConfig } = useConfigStore();
  const game = games.find((g) => g.id === gameId);

  return useMutation({
    mutationFn: async () => {
      if (!game) throw new Error("Game not found");

      const fixtureId = game.match.id;
      const updatedParticipants: GameParticipant[] = [];

      for (const participant of game.participants) {
        const picks = participant.picks;
        if (!picks) continue;

        // Fetch stats for both teams
        const homeStats = await fetchPlayerStatsForFixture(
          fixtureId,
          game.match.homeTeam.id,
        );
        const awayStats = await fetchPlayerStatsForFixture(
          fixtureId,
          game.match.awayTeam.id,
        );

        const allStats = new Map([...homeStats, ...awayStats]);

        const defenseScore = picks.defense
          ? calculateCategoryScore(
              "defense",
              picks.defense,
              allStats.get(picks.defense.id) ?? {},
              scoringConfig,
            )
          : null;

        const passingScore = picks.passing
          ? calculateCategoryScore(
              "passing",
              picks.passing,
              allStats.get(picks.passing.id) ?? {},
              scoringConfig,
            )
          : null;

        const attackingScore = picks.attacking
          ? calculateCategoryScore(
              "attacking",
              picks.attacking,
              allStats.get(picks.attacking.id) ?? {},
              scoringConfig,
            )
          : null;

        const totalPoints = calculateTotalScore(
          defenseScore,
          passingScore,
          attackingScore,
        );

        updatedParticipants.push({
          ...participant,
          score: {
            userId: participant.userId,
            username: participant.username,
            totalPoints,
            defense: defenseScore,
            passing: passingScore,
            attacking: attackingScore,
          },
        });
      }

      return updatedParticipants;
    },
    onSuccess: (updatedParticipants) => {
      updatedParticipants.forEach((p) => updateParticipantScore(gameId, p));
    },
  });
};

// ─── Current User Picks ────────────────────────────────────────────────────────

export const useMyPicks = (gameId: string) => {
  const { user } = useUserStore();
  const { games, updatePicks } = useGameStore();
  const game = games.find((g) => g.id === gameId);
  const myParticipant = game?.participants.find((p) => p.userId === user?.id);

  const savePicks = (picks: UserPicks) => {
    if (!user || !gameId) return;
    updatePicks(gameId, user.id, picks);
  };

  return {
    picks: myParticipant?.picks ?? null,
    savePicks,
  };
};

// ─── Leaderboard ──────────────────────────────────────────────────────────────

export const useLeaderboard = (gameId: string) => {
  const { games } = useGameStore();
  const game = games.find((g) => g.id === gameId);

  const sorted = [...(game?.participants ?? [])]
    .filter((p) => p.score !== null)
    .sort((a, b) => (b.score?.totalPoints ?? 0) - (a.score?.totalPoints ?? 0));

  return sorted;
};
