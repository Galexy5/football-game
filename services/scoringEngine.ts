import { DEFAULT_SCORING_CONFIG } from "@/constants";
import {
  Category,
  CategoryScore,
  Player,
  PlayerPosition,
  PlayerStats,
  ScoreBreakdownItem,
  ScoringConfig,
} from "@/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const isGoalkeeper = (position: PlayerPosition) => position === "goalkeeper";

const applySubstitutionRule = (
  points: number,
  minutesPlayed: number | undefined,
  config: ScoringConfig,
): number => {
  if (
    minutesPlayed !== undefined &&
    minutesPlayed < config.rules.earlySubstitutionCutoff
  ) {
    return Math.round(points * config.rules.earlySubstitutionMultiplier);
  }
  return points;
};

const addBreakdown = (
  items: ScoreBreakdownItem[],
  label: string,
  value: number,
  count: number,
) => {
  if (count === 0) return;
  items.push({ label, value, count, total: value * count });
};

// ─── Defense Scoring ──────────────────────────────────────────────────────────

const calcDefenseScore = (
  player: Player,
  stats: PlayerStats,
  config: ScoringConfig,
): { points: number; breakdown: ScoreBreakdownItem[] } => {
  const breakdown: ScoreBreakdownItem[] = [];
  let points = 0;

  if (isGoalkeeper(player.position)) {
    const gk = config.defense.goalkeeper;

    const saves = stats.saves ?? 0;
    points += saves * gk.save;
    addBreakdown(breakdown, "Saves", gk.save, saves);

    const penSaves = stats.penaltySaves ?? 0;
    points += penSaves * gk.penaltySave;
    addBreakdown(breakdown, "Penalty Saves", gk.penaltySave, penSaves);

    if (stats.cleanSheet) {
      points += gk.cleanSheet;
      addBreakdown(breakdown, "Clean Sheet", gk.cleanSheet, 1);
    }

    const conceded = stats.goalsConceded ?? 0;
    points += conceded * gk.goalConceded;
    addBreakdown(breakdown, "Goals Conceded", gk.goalConceded, conceded);
  } else {
    const out = config.defense.outfield;

    const tackles = stats.tackles ?? 0;
    points += tackles * out.tackle;
    addBreakdown(breakdown, "Tackles", out.tackle, tackles);

    const interceptions = stats.interceptions ?? 0;
    points += interceptions * out.interception;
    addBreakdown(breakdown, "Interceptions", out.interception, interceptions);

    const clearances = stats.clearances ?? 0;
    points += clearances * out.clearance;
    addBreakdown(breakdown, "Clearances", out.clearance, clearances);

    const blocks = stats.blocks ?? 0;
    points += blocks * out.block;
    addBreakdown(breakdown, "Blocks", out.block, blocks);

    const yellows = stats.yellowCards ?? 0;
    points += yellows * out.yellowCard;
    addBreakdown(breakdown, "Yellow Cards", out.yellowCard, yellows);

    const reds = stats.redCards ?? 0;
    points += reds * out.redCard;
    addBreakdown(breakdown, "Red Cards", out.redCard, reds);

    const ownGoals = stats.ownGoals ?? 0;
    points += ownGoals * out.ownGoal;
    addBreakdown(breakdown, "Own Goals", out.ownGoal, ownGoals);
  }

  return { points, breakdown };
};

// ─── Passing Scoring ──────────────────────────────────────────────────────────

const calcPassingScore = (
  stats: PlayerStats,
  config: ScoringConfig,
): { points: number; breakdown: ScoreBreakdownItem[] } => {
  const breakdown: ScoreBreakdownItem[] = [];
  let points = 0;
  const pass = config.passing;

  // Completion rate tier bonus
  const rate = stats.passCompletionRate ?? 0;
  let tierPoints = pass.completionRate.tier4.points;
  let tierLabel = `Pass Completion <70% (${rate}%)`;

  if (rate >= pass.completionRate.tier1.min) {
    tierPoints = pass.completionRate.tier1.points;
    tierLabel = `Pass Completion 90%+ (${rate}%)`;
  } else if (rate >= pass.completionRate.tier2.min) {
    tierPoints = pass.completionRate.tier2.points;
    tierLabel = `Pass Completion 80-89% (${rate}%)`;
  } else if (rate >= pass.completionRate.tier3.min) {
    tierPoints = pass.completionRate.tier3.points;
    tierLabel = `Pass Completion 70-79% (${rate}%)`;
  }

  points += tierPoints;
  if (tierPoints > 0) {
    addBreakdown(breakdown, tierLabel, tierPoints, 1);
  }

  const keyPasses = stats.keyPasses ?? 0;
  points += keyPasses * pass.keyPass;
  addBreakdown(breakdown, "Key Passes", pass.keyPass, keyPasses);

  const assists = stats.assists ?? 0;
  points += assists * pass.assist;
  addBreakdown(breakdown, "Assists", pass.assist, assists);

  const dispossessions = stats.dispossessions ?? 0;
  points += dispossessions * pass.dispossession;
  addBreakdown(breakdown, "Dispossessions", pass.dispossession, dispossessions);

  return { points, breakdown };
};

// ─── Attacking Scoring ────────────────────────────────────────────────────────

const calcAttackingScore = (
  stats: PlayerStats,
  config: ScoringConfig,
): { points: number; breakdown: ScoreBreakdownItem[] } => {
  const breakdown: ScoreBreakdownItem[] = [];
  let points = 0;
  const atk = config.attacking;

  const goals = stats.goals ?? 0;
  points += goals * atk.goal;
  addBreakdown(breakdown, "Goals", atk.goal, goals);

  const shotsOnTarget = stats.shotsOnTarget ?? 0;
  points += shotsOnTarget * atk.shotOnTarget;
  addBreakdown(breakdown, "Shots on Target", atk.shotOnTarget, shotsOnTarget);

  const shotsOnPost = stats.shotsOnPost ?? 0;
  points += shotsOnPost * atk.shotOnPost;
  addBreakdown(breakdown, "Shots on Post", atk.shotOnPost, shotsOnPost);

  const shotsOffTarget = stats.shotsOffTarget ?? 0;
  points += shotsOffTarget * atk.shotOffTarget;
  addBreakdown(
    breakdown,
    "Shots off Target",
    atk.shotOffTarget,
    shotsOffTarget,
  );

  const shotsBlocked = stats.shotsBlocked ?? 0;
  points += shotsBlocked * atk.shotBlocked;
  addBreakdown(breakdown, "Shots Blocked", atk.shotBlocked, shotsBlocked);

  const assists = stats.assists ?? 0;
  points += assists * atk.assist;
  addBreakdown(breakdown, "Assists", atk.assist, assists);

  const pensMissed = stats.penaltiesMissed ?? 0;
  points += pensMissed * atk.penaltyMissed;
  addBreakdown(breakdown, "Penalties Missed", atk.penaltyMissed, pensMissed);

  return { points, breakdown };
};

// ─── Main Calculator ──────────────────────────────────────────────────────────

export const calculateCategoryScore = (
  category: Category,
  player: Player,
  stats: PlayerStats,
  config: ScoringConfig = DEFAULT_SCORING_CONFIG,
): CategoryScore => {
  let raw: { points: number; breakdown: ScoreBreakdownItem[] };

  switch (category) {
    case "defense":
      raw = calcDefenseScore(player, stats, config);
      break;
    case "passing":
      raw = calcPassingScore(stats, config);
      break;
    case "attacking":
      raw = calcAttackingScore(stats, config);
      break;
  }

  const finalPoints = applySubstitutionRule(
    raw.points,
    stats.minutesPlayed,
    config,
  );

  return {
    category,
    player,
    stats,
    points: finalPoints,
    breakdown: raw.breakdown,
  };
};

export const calculateTotalScore = (
  defenseScore: CategoryScore | null,
  passingScore: CategoryScore | null,
  attackingScore: CategoryScore | null,
): number => {
  return (
    (defenseScore?.points ?? 0) +
    (passingScore?.points ?? 0) +
    (attackingScore?.points ?? 0)
  );
};
