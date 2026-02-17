import { COLORS } from "@/constants";
import { MOCK_MATCH, MOCK_UPCOMING } from "@/constants/mockData";
import { Match } from "@/types";
import { format } from "date-fns";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// TODO: replace MOCK_MATCH and MOCK_UPCOMING with useFixtures(new Date()) from @/hooks

// ─── Live Match Hero ──────────────────────────────────────────────────────────

const LiveMatchCard = ({
  match,
  onPress,
}: {
  match: Match;
  onPress: () => void;
}) => (
  <View style={styles.heroCard}>
    <View style={styles.heroTop}>
      <View style={styles.heroMeta}>
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>
        <Text style={styles.heroComp}>{match.competition}</Text>
        <Text style={styles.heroMinute}>67'</Text>
      </View>
      <View style={styles.heroTeams}>
        <View style={styles.heroTeam}>
          <View
            style={[
              styles.teamBadge,
              { backgroundColor: match.homeTeam.primaryColor + "22" },
            ]}
          >
            <Text
              style={[
                styles.teamBadgeText,
                { color: match.homeTeam.primaryColor },
              ]}
            >
              {match.homeTeam.shortName}
            </Text>
          </View>
          <Text style={styles.teamName}>{match.homeTeam.name}</Text>
        </View>
        <Text style={styles.scoreline}>
          {match.homeScore} – {match.awayScore}
        </Text>
        <View style={styles.heroTeam}>
          <View
            style={[
              styles.teamBadge,
              { backgroundColor: match.awayTeam.primaryColor + "22" },
            ]}
          >
            <Text
              style={[
                styles.teamBadgeText,
                { color: match.awayTeam.primaryColor },
              ]}
            >
              {match.awayTeam.shortName}
            </Text>
          </View>
          <Text style={styles.teamName}>{match.awayTeam.name}</Text>
        </View>
      </View>
    </View>
    <View style={styles.heroFooter}>
      <Text style={styles.heroRound}>{match.round}</Text>
      <TouchableOpacity
        style={styles.createBtn}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={styles.createBtnText}>+ CREATE GAME</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─── Upcoming Row ─────────────────────────────────────────────────────────────

const UpcomingRow = ({
  match,
  onPress,
}: {
  match: Match;
  onPress: () => void;
}) => (
  <TouchableOpacity
    style={styles.upcomingRow}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.upcomingInfo}>
      <Text style={styles.upcomingTeams}>
        {match.homeTeam.name} vs {match.awayTeam.name}
      </Text>
      <Text style={styles.upcomingComp}>{match.competition}</Text>
    </View>
    <Text style={styles.upcomingTime}>{format(match.kickoff, "HH:mm")}</Text>
  </TouchableOpacity>
);

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const handleMatchPress = (match: Match) => {
    router.push({ pathname: "/game/picks", params: { matchId: match.id } });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>
            {format(new Date(), "MMM dd, yyyy")}
          </Text>
          <Text style={styles.title}>TODAY{"\n"}MATCHES</Text>
        </View>

        <LiveMatchCard
          match={MOCK_MATCH}
          onPress={() => handleMatchPress(MOCK_MATCH)}
        />

        <Text style={styles.sectionLabel}>Upcoming</Text>
        <View style={styles.upcomingCard}>
          {MOCK_UPCOMING.map((match) => (
            <UpcomingRow
              key={match.id}
              match={match}
              onPress={() => handleMatchPress(match)}
            />
          ))}
        </View>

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
  heroCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: COLORS.bg.card,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  heroTop: { padding: 20 },
  heroMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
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
  heroComp: {
    fontSize: 12,
    color: COLORS.text.secondary,
    fontWeight: "500",
    flex: 1,
  },
  heroMinute: { fontSize: 12, color: COLORS.accent.warning, fontWeight: "700" },
  heroTeams: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroTeam: { alignItems: "center", gap: 6, flex: 1 },
  teamBadge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  teamBadgeText: { fontSize: 14, fontWeight: "800" },
  teamName: { fontSize: 13, fontWeight: "600", color: COLORS.text.primary },
  scoreline: {
    fontSize: 48,
    fontWeight: "800",
    color: COLORS.text.primary,
    letterSpacing: 4,
    paddingHorizontal: 12,
  },
  heroFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: COLORS.bg.elevated,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
  },
  heroRound: { fontSize: 12, color: COLORS.text.muted },
  createBtn: {
    backgroundColor: COLORS.accent.warning,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  createBtnText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#000",
    letterSpacing: 0.5,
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
  upcomingCard: {
    marginHorizontal: 16,
    backgroundColor: COLORS.bg.card,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  upcomingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.default,
  },
  upcomingInfo: { flex: 1 },
  upcomingTeams: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text.primary,
  },
  upcomingComp: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
  upcomingTime: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.accent.warning,
  },
});
