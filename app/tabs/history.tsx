import { COLORS } from "@/constants";
import { MOCK_HISTORY } from "@/constants/mockData";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: replace MOCK_HISTORY with real data from useGameStore() + useUserStore() from @/store

const MEDALS = ["🥇", "🥈", "🥉"];

export default function HistoryScreen() {
  const wins = MOCK_HISTORY.filter((g) => g.rank === 1).length;
  const totalPts = MOCK_HISTORY.reduce((s, g) => s + g.pts, 0);
  const best = Math.max(...MOCK_HISTORY.map((g) => g.pts));
  const avgPts = Math.round(totalPts / MOCK_HISTORY.length);

  const stats = [
    {
      label: "Games",
      value: MOCK_HISTORY.length,
      color: COLORS.accent.primary,
    },
    {
      label: "Wins",
      value: wins,
      color: COLORS.accent.warning,
      sub: `${Math.round((wins / MOCK_HISTORY.length) * 100)}% win rate`,
    },
    { label: "Best Score", value: best, color: COLORS.accent.success },
    {
      label: "Total Pts",
      value: totalPts,
      color: COLORS.accent.primary,
      sub: `~${avgPts} avg / game`,
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Season 2025/26</Text>
          <Text style={styles.title}>YOUR{"\n"}STATS</Text>
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.color }]}>
                {stat.value}
              </Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              {stat.sub && <Text style={styles.statSub}>{stat.sub}</Text>}
            </View>
          ))}
        </View>

        {/* Results */}
        <Text style={styles.sectionLabel}>Results</Text>

        <View style={styles.resultsCard}>
          {MOCK_HISTORY.map((g, i) => (
            <View
              key={g.id}
              style={[
                styles.resultRow,
                i < MOCK_HISTORY.length - 1 && styles.resultRowBorder,
              ]}
            >
              <Text style={styles.resultMedal}>
                {MEDALS[g.rank - 1] ?? `#${g.rank}`}
              </Text>
              <View style={styles.resultInfo}>
                <Text style={styles.resultMatch}>
                  {g.home} vs {g.away}
                </Text>
                <Text style={styles.resultMeta}>
                  {g.date} · {g.score} · {g.players} players
                </Text>
              </View>
              <Text
                style={[styles.resultPts, g.rank === 1 && styles.resultPtsGold]}
              >
                {g.pts}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ height: 40 }} />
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

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: COLORS.bg.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  statValue: { fontSize: 38, fontWeight: "800", lineHeight: 42 },
  statLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.text.muted,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  statSub: {
    fontSize: 12,
    color: COLORS.accent.warning,
    fontWeight: "600",
    marginTop: 2,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  resultsCard: {
    marginHorizontal: 16,
    backgroundColor: COLORS.bg.card,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  resultRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.default,
  },
  resultMedal: { fontSize: 22, width: 36 },
  resultInfo: { flex: 1, marginLeft: 4 },
  resultMatch: { fontSize: 14, fontWeight: "600", color: COLORS.text.primary },
  resultMeta: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
  resultPts: { fontSize: 24, fontWeight: "800", color: COLORS.text.primary },
  resultPtsGold: { color: COLORS.accent.warning },
});
