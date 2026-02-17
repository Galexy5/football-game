import { COLORS } from "@/constants";
import { MOCK_LEADERBOARD } from "@/constants/mockData";
import { Category, CategoryScore, GameParticipant } from "@/types";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: replace MOCK_MATCH and MOCK_LEADERBOARD with useGameStore() + useLeaderboard() from @/hooks

const CAT_META: Record<
  Category,
  { label: string; emoji: string; color: string; bg: string }
> = {
  defense: {
    label: "Defense",
    emoji: "🛡️",
    color: COLORS.category.defense,
    bg: COLORS.category.defense + "1A",
  },
  passing: {
    label: "Passing",
    emoji: "🎯",
    color: COLORS.category.passing,
    bg: COLORS.category.passing + "1A",
  },
  attacking: {
    label: "Attacking",
    emoji: "⚽",
    color: COLORS.category.attacking,
    bg: COLORS.category.attacking + "1A",
  },
};

// ─── Category Score Card ──────────────────────────────────────────────────────

const CategoryCard = ({
  score,
  category,
}: {
  score: CategoryScore;
  category: Category;
}) => {
  const meta = CAT_META[category];
  return (
    <View
      style={[
        styles.catCard,
        { borderLeftColor: meta.color, backgroundColor: meta.bg },
      ]}
    >
      <View style={styles.catCardHeader}>
        <View>
          <Text style={[styles.catCardLabel, { color: meta.color }]}>
            {meta.emoji} {meta.label}
          </Text>
          <Text style={styles.catCardPlayer}>{score.player.name}</Text>
        </View>
        <Text style={[styles.catCardPts, { color: meta.color }]}>
          {score.points >= 0 ? "+" : ""}
          {score.points}
        </Text>
      </View>
      {score.breakdown.map((item, i) => (
        <View key={i} style={styles.breakdownRow}>
          <Text style={styles.breakdownLabel}>{item.label}</Text>
          <Text
            style={[
              styles.breakdownVal,
              item.total >= 0 ? styles.pos : styles.neg,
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

// ─── Leaderboard Item ─────────────────────────────────────────────────────────

const LeaderboardItem = ({
  participant,
  rank,
}: {
  participant: GameParticipant;
  rank: number;
}) => {
  const [expanded, setExpanded] = useState(rank === 1);
  const medals = ["🥇", "🥈", "🥉"];
  const isFirst = rank === 1;
  const score = participant.score;

  return (
    <View style={[styles.lbItem, isFirst && styles.lbItemFirst]}>
      <TouchableOpacity
        style={styles.lbRow}
        onPress={() => setExpanded((e) => !e)}
        activeOpacity={0.7}
      >
        <Text style={[styles.lbRank, isFirst && styles.lbRankGold]}>
          {rank}
        </Text>
        <View style={[styles.lbAvatar, isFirst && styles.lbAvatarGold]}>
          <Text
            style={[styles.lbAvatarText, isFirst && styles.lbAvatarTextGold]}
          >
            {participant.username.charAt(0)}
          </Text>
        </View>
        <Text style={styles.lbName}>{participant.username}</Text>
        <View style={styles.lbPtsWrap}>
          <Text style={[styles.lbPts, isFirst && styles.lbPtsGold]}>
            {score?.totalPoints ?? 0}
          </Text>
          <Text style={styles.lbPtsLabel}>pts</Text>
        </View>
        <Text style={styles.lbChevron}>{expanded ? "▲" : "▼"}</Text>
      </TouchableOpacity>

      {expanded && score && (
        <View style={styles.lbDetail}>
          {(["defense", "passing", "attacking"] as Category[]).map((cat) => {
            const catScore = score[cat];
            return catScore ? (
              <CategoryCard key={cat} score={catScore} category={cat} />
            ) : null;
          })}
        </View>
      )}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function GamesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>LEADERBOARD</Text>
        </View>

        {MOCK_LEADERBOARD.map((participant, i) => (
          <LeaderboardItem
            key={participant.userId}
            participant={participant}
            rank={i + 1}
          />
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg.primary },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    marginBottom: 6,
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    color: COLORS.text.primary,
    lineHeight: 44,
    letterSpacing: 0.5,
  },

  // Match bar
  matchBar: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: COLORS.bg.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    alignItems: "center",
  },
  matchBarTeams: {
    fontSize: 13,
    color: COLORS.text.secondary,
    fontWeight: "500",
    marginBottom: 8,
  },
  matchBarScore: {
    fontSize: 52,
    fontWeight: "800",
    color: COLORS.text.primary,
    letterSpacing: 6,
    lineHeight: 56,
  },
  matchBarBottom: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  liveBadge: {
    backgroundColor: COLORS.accent.danger,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  liveText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#FFF",
    letterSpacing: 1,
  },
  matchBarComp: { fontSize: 12, color: COLORS.text.secondary },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  // Leaderboard item
  lbItem: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: COLORS.bg.card,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  lbItemFirst: { borderColor: COLORS.accent.warning + "66" },
  lbRow: { flexDirection: "row", alignItems: "center", padding: 14 },
  lbRank: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text.muted,
    width: 36,
    lineHeight: 28,
  },
  lbRankGold: { color: COLORS.accent.warning },
  lbAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bg.elevated,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  lbAvatarGold: {
    backgroundColor: COLORS.accent.warning + "22",
    borderWidth: 1.5,
    borderColor: COLORS.accent.warning + "44",
  },
  lbAvatarText: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text.secondary,
  },
  lbAvatarTextGold: { color: COLORS.accent.warning },
  lbName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text.primary,
  },
  lbPtsWrap: { alignItems: "flex-end", marginRight: 8 },
  lbPts: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text.primary,
    lineHeight: 28,
  },
  lbPtsGold: { color: COLORS.accent.warning },
  lbPtsLabel: { fontSize: 10, color: COLORS.text.muted, fontWeight: "600" },
  lbChevron: { fontSize: 10, color: COLORS.text.muted },

  lbDetail: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    padding: 10,
    gap: 8,
  },

  // Category card
  catCard: {
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 3,
  },
  catCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  catCardLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  catCardPlayer: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text.primary,
    marginTop: 2,
  },
  catCardPts: { fontSize: 24, fontWeight: "800", lineHeight: 26 },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  breakdownLabel: { fontSize: 12, color: COLORS.text.secondary },
  breakdownVal: { fontSize: 12, fontWeight: "600" },
  pos: { color: COLORS.accent.success },
  neg: { color: COLORS.accent.danger },
});
