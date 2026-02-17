import { COLORS, DEFAULT_SCORING_CONFIG } from "@/constants";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PointRow {
  label: string;
  value: number;
}

interface RuleCard {
  icon: string;
  title: string;
  body: string;
}

// ─── Data (derived from SCORING_CONFIG — stays in sync automatically) ─────────

const DEFENSE_OUTFIELD_ROWS: PointRow[] = [
  { label: "Tackle", value: DEFAULT_SCORING_CONFIG.defense.outfield.tackle },
  {
    label: "Interception",
    value: DEFAULT_SCORING_CONFIG.defense.outfield.interception,
  },
  {
    label: "Clearance / Block",
    value: DEFAULT_SCORING_CONFIG.defense.outfield.clearance,
  },
  {
    label: "Yellow Card",
    value: DEFAULT_SCORING_CONFIG.defense.outfield.yellowCard,
  },
  { label: "Red Card", value: DEFAULT_SCORING_CONFIG.defense.outfield.redCard },
  { label: "Own Goal", value: DEFAULT_SCORING_CONFIG.defense.outfield.ownGoal },
];

const DEFENSE_GK_ROWS: PointRow[] = [
  { label: "Save", value: DEFAULT_SCORING_CONFIG.defense.goalkeeper.save },
  {
    label: "Penalty Save",
    value: DEFAULT_SCORING_CONFIG.defense.goalkeeper.penaltySave,
  },
  {
    label: "Clean Sheet",
    value: DEFAULT_SCORING_CONFIG.defense.goalkeeper.cleanSheet,
  },
  {
    label: "Goal Conceded",
    value: DEFAULT_SCORING_CONFIG.defense.goalkeeper.goalConceded,
  },
];

const PASSING_ROWS: PointRow[] = [
  {
    label: "Pass completion 90%+",
    value: DEFAULT_SCORING_CONFIG.passing.completionRate.tier1.points,
  },
  {
    label: "Pass completion 80–89%",
    value: DEFAULT_SCORING_CONFIG.passing.completionRate.tier2.points,
  },
  {
    label: "Pass completion 70–79%",
    value: DEFAULT_SCORING_CONFIG.passing.completionRate.tier3.points,
  },
  { label: "Key Pass", value: DEFAULT_SCORING_CONFIG.passing.keyPass },
  { label: "Assist", value: DEFAULT_SCORING_CONFIG.passing.assist },
  {
    label: "Dispossession",
    value: DEFAULT_SCORING_CONFIG.passing.dispossession,
  },
];

const ATTACKING_ROWS: PointRow[] = [
  { label: "Goal", value: DEFAULT_SCORING_CONFIG.attacking.goal },
  {
    label: "Shot on Target",
    value: DEFAULT_SCORING_CONFIG.attacking.shotOnTarget,
  },
  {
    label: "Shot on Post / Bar",
    value: DEFAULT_SCORING_CONFIG.attacking.shotOnPost,
  },
  { label: "Assist", value: DEFAULT_SCORING_CONFIG.attacking.assist },
  {
    label: "Shot off Target",
    value: DEFAULT_SCORING_CONFIG.attacking.shotOffTarget,
  },
  {
    label: "Shot Blocked",
    value: DEFAULT_SCORING_CONFIG.attacking.shotBlocked,
  },
  {
    label: "Penalty Missed",
    value: DEFAULT_SCORING_CONFIG.attacking.penaltyMissed,
  },
];

const SPECIAL_RULES: RuleCard[] = [
  {
    icon: "🔄",
    title: "Early substitution",
    body: `If your player is subbed off before the ${DEFAULT_SCORING_CONFIG.rules.earlySubstitutionCutoff}th minute, all their points for that category are halved. A player who plays 90 minutes should score more than one who plays 45.`,
  },
  {
    icon: "📊",
    title: "Stats source",
    body: "All stats are pulled from API-Football after the final whistle. Scores are calculated automatically — no manual counting.",
  },
  {
    icon: "🏆",
    title: "Winning",
    body: "The player with the highest combined total across all 3 categories wins that game. Points accumulate in your History across the season.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const PointsTable = ({ rows }: { rows: PointRow[] }) => (
  <View style={styles.table}>
    <View style={[styles.tableRow, styles.tableHeader]}>
      <Text style={styles.tableHeaderText}>Action</Text>
      <Text style={styles.tableHeaderText}>Points</Text>
    </View>
    {rows.map((row, i) => (
      <View
        key={i}
        style={[styles.tableRow, i < rows.length - 1 && styles.tableRowBorder]}
      >
        <Text style={styles.tableLabel}>{row.label}</Text>
        <Text
          style={[styles.tableValue, row.value >= 0 ? styles.pos : styles.neg]}
        >
          {row.value >= 0 ? "+" : ""}
          {row.value}
        </Text>
      </View>
    ))}
  </View>
);

const ExampleBox = ({
  title,
  rows,
  total,
}: {
  title: string;
  rows: { label: string; value: number }[];
  total: number;
}) => (
  <View style={styles.exampleBox}>
    <Text style={styles.exampleLabel}>Example — {title}</Text>
    {rows.map((r, i) => (
      <View key={i} style={styles.exampleRow}>
        <Text style={styles.exampleRowLabel}>{r.label}</Text>
        <Text
          style={[
            styles.exampleRowValue,
            r.value >= 0 ? styles.pos : styles.neg,
          ]}
        >
          {r.value >= 0 ? "+" : ""}
          {r.value}
        </Text>
      </View>
    ))}
    <View style={styles.exampleTotal}>
      <Text style={styles.exampleTotalLabel}>Total</Text>
      <Text style={styles.exampleTotalValue}>+{total} pts</Text>
    </View>
  </View>
);

const RuleCardItem = ({ rule }: { rule: RuleCard }) => (
  <View style={styles.ruleCard}>
    <Text style={styles.ruleIcon}>{rule.icon}</Text>
    <View style={styles.ruleTextWrap}>
      <Text style={styles.ruleTitle}>{rule.title}</Text>
      <Text style={styles.ruleBody}>{rule.body}</Text>
    </View>
  </View>
);

const SubHeader = ({ label }: { label: string }) => (
  <Text style={styles.subHeader}>{label}</Text>
);

// ─── Accordion Step ───────────────────────────────────────────────────────────

const Step = ({
  num,
  title,
  isOpen,
  onToggle,
  children,
}: {
  num: number;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) => (
  <View style={styles.step}>
    <TouchableOpacity
      style={styles.stepHeader}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.stepNum}>
        <Text style={styles.stepNumText}>{num}</Text>
      </View>
      <Text style={styles.stepTitle}>{title}</Text>
      <Text style={styles.stepChevron}>{isOpen ? "▲" : "▼"}</Text>
    </TouchableOpacity>
    {isOpen && <View style={styles.stepBody}>{children}</View>}
  </View>
);

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function GuideScreen() {
  const [openStep, setOpenStep] = useState<number | null>(1);
  const toggle = (n: number) => setOpenStep((prev) => (prev === n ? null : n));

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.pageHeader}>
          <Text style={styles.eyebrow}>The Rules</Text>
          <Text style={styles.pageTitle}>HOW TO{"\n"}PLAY</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>PICK · WATCH · WIN</Text>
          <Text style={styles.heroSub}>
            Before a match, each player picks 3 footballers — one per category.
            Points are scored from real match stats after the final whistle.
            Highest total wins.
          </Text>
        </View>

        {/* Step 1 — Picking */}
        <Step
          num={1}
          title="Pick your 3 players"
          isOpen={openStep === 1}
          onToggle={() => toggle(1)}
        >
          <Text style={styles.stepDesc}>
            Select <Text style={styles.bold}>one footballer per category</Text>:
            Defense, Passing, and Attacking. Lock in your picks{" "}
            <Text style={styles.bold}>before kick-off</Text>.
          </Text>

          <View style={styles.catPillRow}>
            {[
              { label: "🛡️  Defense", color: COLORS.category.defense },
              { label: "🎯  Passing", color: COLORS.category.passing },
              { label: "⚽  Attacking", color: COLORS.category.attacking },
            ].map((c) => (
              <View
                key={c.label}
                style={[styles.catPill, { borderColor: c.color }]}
              >
                <Text style={[styles.catPillText, { color: c.color }]}>
                  {c.label}
                </Text>
              </View>
            ))}
          </View>

          <RuleCardItem
            rule={{
              icon: "⚡",
              title: "Double up rule",
              body: "You can assign one player to up to 2 categories — e.g. Trent covering both Defense and Passing. This means you can field just 2 players instead of 3, for higher risk and higher reward.",
            }}
          />
          <RuleCardItem
            rule={{
              icon: "🧤",
              title: "Goalkeepers",
              body: "Can only score in the Defense category. Assigning a GK to Passing or Attacking earns zero points for those slots.",
            }}
          />
        </Step>

        {/* Step 2 — Defense */}
        <Step
          num={2}
          title="Defense scoring"
          isOpen={openStep === 2}
          onToggle={() => toggle(2)}
        >
          <Text style={styles.stepDesc}>
            Pick an outfield player or a goalkeeper. Each has their own point
            system.
          </Text>
          <SubHeader label="Outfield Player" />
          <PointsTable rows={DEFENSE_OUTFIELD_ROWS} />
          <SubHeader label="Goalkeeper" />
          <PointsTable rows={DEFENSE_GK_ROWS} />
        </Step>

        {/* Step 3 — Passing */}
        <Step
          num={3}
          title="Passing scoring"
          isOpen={openStep === 3}
          onToggle={() => toggle(3)}
        >
          <Text style={styles.stepDesc}>
            Passing rewards players who control the game. Pass completion gives
            a flat bonus based on accuracy across the full match.
          </Text>
          <PointsTable rows={PASSING_ROWS} />
          <ExampleBox
            title="Ødegaard"
            rows={[
              { label: "Pass completion 91% (90%+)", value: 6 },
              { label: "Key Passes ×3", value: 6 },
              { label: "Assist ×1", value: 5 },
              { label: "Dispossessed ×1", value: -2 },
            ]}
            total={15}
          />
        </Step>

        {/* Step 4 — Attacking */}
        <Step
          num={4}
          title="Attacking scoring"
          isOpen={openStep === 4}
          onToggle={() => toggle(4)}
        >
          <Text style={styles.stepDesc}>
            Goals and assists earn big — but wasteful shooting costs you. Being
            aggressive is rewarded; being reckless is not.
          </Text>
          <PointsTable rows={ATTACKING_ROWS} />
          <ExampleBox
            title="Saka"
            rows={[
              { label: "Goal ×1", value: 6 },
              { label: "Shots on Target ×2", value: 4 },
              { label: "Shot on Post ×1", value: 3 },
              { label: "Assist ×1", value: 4 },
              { label: "Shot off Target ×2", value: -2 },
            ]}
            total={15}
          />
        </Step>

        {/* Step 5 — Special rules */}
        <Step
          num={5}
          title="Special rules"
          isOpen={openStep === 5}
          onToggle={() => toggle(5)}
        >
          <Text style={styles.stepDesc}>
            A couple of extra rules that keep the game fair.
          </Text>
          {SPECIAL_RULES.map((rule, i) => (
            <RuleCardItem key={i} rule={rule} />
          ))}
        </Step>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg.primary,
  },

  // Header
  pageHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    marginBottom: 6,
  },
  pageTitle: {
    fontSize: 40,
    fontWeight: "800",
    color: COLORS.text.primary,
    lineHeight: 44,
    letterSpacing: 0.5,
  },

  // Hero
  hero: {
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: COLORS.bg.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.category.defense + "40",
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.category.defense,
    letterSpacing: 1,
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 14,
    color: COLORS.text.secondary,
    lineHeight: 22,
  },

  // Step accordion
  step: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: COLORS.bg.card,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.bg.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.accent.warning,
  },
  stepTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text.primary,
  },
  stepChevron: {
    fontSize: 10,
    color: COLORS.text.muted,
  },
  stepBody: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    paddingTop: 14,
  },
  stepDesc: {
    fontSize: 13,
    color: COLORS.text.secondary,
    lineHeight: 21,
    marginBottom: 14,
  },
  bold: {
    color: COLORS.text.primary,
    fontWeight: "600",
  },

  // Sub-header inside step body
  subHeader: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    marginBottom: 6,
    marginTop: 12,
  },

  // Category pills
  catPillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  catPill: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  catPillText: {
    fontSize: 12,
    fontWeight: "700",
  },

  // Points table
  table: {
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  tableHeader: {
    backgroundColor: COLORS.bg.elevated,
  },
  tableHeaderText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: COLORS.text.muted,
  },
  tableRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  tableRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.default,
  },
  tableLabel: {
    fontSize: 13,
    color: COLORS.text.secondary,
  },
  tableValue: {
    fontSize: 13,
    fontWeight: "700",
  },

  // Example box
  exampleBox: {
    backgroundColor: COLORS.bg.elevated,
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  exampleLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    marginBottom: 10,
  },
  exampleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  exampleRowLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
  },
  exampleRowValue: {
    fontSize: 12,
    fontWeight: "600",
  },
  exampleTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    marginTop: 8,
    paddingTop: 8,
  },
  exampleTotalLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text.primary,
  },
  exampleTotalValue: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.accent.warning,
  },

  // Rule card
  ruleCard: {
    flexDirection: "row",
    gap: 12,
    padding: 12,
    backgroundColor: COLORS.bg.elevated,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  ruleIcon: {
    fontSize: 22,
    lineHeight: 28,
  },
  ruleTextWrap: {
    flex: 1,
  },
  ruleTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  ruleBody: {
    fontSize: 13,
    color: COLORS.text.secondary,
    lineHeight: 20,
  },

  // Shared
  pos: { color: COLORS.accent.success },
  neg: { color: COLORS.accent.danger },
});
