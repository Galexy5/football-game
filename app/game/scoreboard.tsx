import { COLORS } from "@/constants";
import { useCalculateScores, useLeaderboard } from "@/hooks";
import { useGameStore } from "@/store";
import { Category, CategoryScore, UserScore } from "@/types";
import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Missing useState import
import { useState } from "react";

const CATEGORY_META: Record<
  Category,
  { label: string; emoji: string; color: string }
> = {
  defense: { label: "Defense", emoji: "🛡️", color: COLORS.category.defense },
  passing: { label: "Passing", emoji: "🎯", color: COLORS.category.passing },
  attacking: {
    label: "Attacking",
    emoji: "⚽",
    color: COLORS.category.attacking,
  },
};

// ─── Category Score Card ──────────────────────────────────────────────────────

const CategoryCard = ({ score }: { score: CategoryScore }) => {
  const meta = CATEGORY_META[score.category];
  return (
    <View style={[styles.categoryCard, { borderLeftColor: meta.color }]}>
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryEmoji}>{meta.emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.categoryLabel, { color: meta.color }]}>
            {meta.label}
          </Text>
          <Text style={styles.playerName}>{score.player.name}</Text>
        </View>
        <Text style={[styles.categoryPoints, { color: meta.color }]}>
          {score.points > 0 ? "+" : ""}
          {score.points} pts
        </Text>
      </View>
      {/* Breakdown */}
      {score.breakdown.map((item, i) => (
        <View key={i} style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>
            {item.label} ×{item.count}
          </Text>
          <Text
            style={[
              styles.breakdownValue,
              {
                color:
                  item.total >= 0
                    ? COLORS.accent.success
                    : COLORS.accent.danger,
              },
            ]}
          >
            {item.total >= 0 ? "+" : ""}
            {item.total}
          </Text>
        </View>
      ))}
    </View>
  );
};

// ─── Leaderboard Row ──────────────────────────────────────────────────────────

const LeaderboardRow = ({
  rank,
  userScore,
  isExpanded,
  onPress,
}: {
  rank: number;
  userScore: { username: string; score: UserScore | null };
  isExpanded: boolean;
  onPress: () => void;
}) => {
  const totalPoints = userScore.score?.totalPoints ?? 0;
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <View style={styles.leaderboardItem}>
      <TouchableOpacity style={styles.leaderboardRow} onPress={onPress}>
        <Text style={styles.rankEmoji}>{medals[rank] ?? `#${rank + 1}`}</Text>
        <Text style={styles.leaderboardName}>{userScore.username}</Text>
        <Text
          style={[
            styles.leaderboardPoints,
            { color: rank === 0 ? COLORS.accent.warning : COLORS.text.primary },
          ]}
        >
          {totalPoints} pts
        </Text>
        <Text style={styles.expandArrow}>{isExpanded ? "▲" : "▼"}</Text>
      </TouchableOpacity>

      {isExpanded && userScore.score && (
        <View style={styles.scoreDetail}>
          {(["defense", "passing", "attacking"] as Category[]).map((cat) => {
            const catScore = userScore.score![cat];
            return catScore ? (
              <CategoryCard key={cat} score={catScore} />
            ) : null;
          })}
        </View>
      )}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ScoreboardScreen() {
  const { gameId } = useLocalSearchParams<{ gameId: string }>();
  const { games } = useGameStore();
  const game = games.find((g) => g.id === gameId);
  const leaderboard = useLeaderboard(gameId ?? "");
  const { mutate: calculateScores, isPending } = useCalculateScores(
    gameId ?? "",
  );

  const [expandedUser, setExpandedUser] = useState<string | null>(null);

  const toggleExpand = (userId: string) => {
    setExpandedUser((prev) => (prev === userId ? null : userId));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Scoreboard</Text>
        {game && (
          <Text style={styles.matchTitle}>
            {game.match.homeTeam.shortName} {game.match.homeScore ?? "?"} –{" "}
            {game.match.awayScore ?? "?"} {game.match.awayTeam.shortName}
          </Text>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Refresh Scores Button */}
        {game?.status === "finished" && (
          <TouchableOpacity
            style={styles.refreshBtn}
            onPress={() => calculateScores()}
            disabled={isPending}
          >
            {isPending ? (
              <ActivityIndicator color="#FFF" size="small" />
            ) : (
              <Text style={styles.refreshBtnText}>
                🔄 Calculate Final Scores
              </Text>
            )}
          </TouchableOpacity>
        )}

        {/* Leaderboard */}
        {leaderboard.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>⏳</Text>
            <Text style={styles.emptyText}>
              Scores will appear here after the match
            </Text>
          </View>
        ) : (
          leaderboard.map((participant, i) => (
            <LeaderboardRow
              key={participant.userId}
              rank={i}
              userScore={participant}
              isExpanded={expandedUser === participant.userId}
              onPress={() => toggleExpand(participant.userId)}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg.primary },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  back: { color: COLORS.accent.primary, fontSize: 16, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: "700", color: COLORS.text.primary },
  matchTitle: { fontSize: 14, color: COLORS.text.secondary, marginTop: 4 },
  content: { flex: 1, paddingHorizontal: 20 },
  refreshBtn: {
    backgroundColor: COLORS.accent.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  refreshBtnText: { color: "#FFF", fontWeight: "700", fontSize: 15 },
  leaderboardItem: {
    marginBottom: 10,
    backgroundColor: COLORS.bg.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    overflow: "hidden",
  },
  leaderboardRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  rankEmoji: { fontSize: 22, marginRight: 12 },
  leaderboardName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text.primary,
  },
  leaderboardPoints: { fontSize: 18, fontWeight: "700", marginRight: 8 },
  expandArrow: { fontSize: 12, color: COLORS.text.muted },
  scoreDetail: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    padding: 12,
  },
  categoryCard: {
    backgroundColor: COLORS.bg.elevated,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryEmoji: { fontSize: 18, marginRight: 10 },
  categoryLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  playerName: { fontSize: 14, fontWeight: "600", color: COLORS.text.primary },
  categoryPoints: { fontSize: 18, fontWeight: "700" },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  breakdownLabel: { fontSize: 12, color: COLORS.text.secondary },
  breakdownValue: { fontSize: 12, fontWeight: "600" },
  emptyState: { alignItems: "center", paddingTop: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 16 },
  emptyText: {
    fontSize: 16,
    color: COLORS.text.secondary,
    textAlign: "center",
    lineHeight: 24,
  },
});
