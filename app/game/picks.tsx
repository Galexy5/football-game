// import { COLORS, GAME_RULES } from "@/constants";
// import { MOCK_SQUAD_ARSENAL, MOCK_SQUAD_LIVERPOOL } from "@/constants/mockData";
// import { Category, Player, UserPicks } from "@/types";
// import { router } from "expo-router";
// import { useRef, useState } from "react";
// import {
//   Animated,
//   Modal,
//   PanResponder,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   Vibration,
//   View,
// } from "react-native";
// import {
//   SafeAreaView,
//   useSafeAreaInsets,
// } from "react-native-safe-area-context";

// // TODO: replace MOCK_SQUAD_* with useSquad(teamId) from @/hooks

// // ─── Swipe-to-lock constants (must be at top, used in component + styles) ─────

// const TRACK_WIDTH = 300;
// const BALL_SIZE = 56;
// const TRACK_PAD = 4;
// const MAX_DRAG = TRACK_WIDTH - BALL_SIZE - TRACK_PAD * 2;
// const LOCK_THRESH = MAX_DRAG * 0.82;

// // ─── Data ─────────────────────────────────────────────────────────────────────

// const ALL_PLAYERS = [...MOCK_SQUAD_ARSENAL, ...MOCK_SQUAD_LIVERPOOL];

// const CAT_META: Record<
//   Category,
//   { label: string; emoji: string; color: string; bg: string }
// > = {
//   defense: {
//     label: "Defense",
//     emoji: "🛡️",
//     color: COLORS.category.defense,
//     bg: COLORS.category.defense + "22",
//   },
//   passing: {
//     label: "Passing",
//     emoji: "🎯",
//     color: COLORS.category.passing,
//     bg: COLORS.category.passing + "22",
//   },
//   attacking: {
//     label: "Attacking",
//     emoji: "⚽",
//     color: COLORS.category.attacking,
//     bg: COLORS.category.attacking + "22",
//   },
// };

// // ─── Swipe to Lock ─────────────────────────────────────────────────────────────

// const SwipeToLock = ({
//   enabled,
//   onLocked,
// }: {
//   enabled: boolean;
//   onLocked: () => void;
// }) => {
//   const insets = useSafeAreaInsets();

//   // insets.bottom covers Android gesture nav bar AND iPhone home indicator.
//   // Without this, the tab bar renders behind the system navigation UI.
//   const tabBarHeight = 60 + insets.bottom;
//   const dragX = useRef(new Animated.Value(0)).current;
//   const locked = useRef(false);

//   const fillWidth = dragX.interpolate({
//     inputRange: [0, MAX_DRAG],
//     outputRange: [BALL_SIZE + TRACK_PAD * 2, TRACK_WIDTH],
//     extrapolate: "clamp",
//   });

//   const labelOpacity = dragX.interpolate({
//     inputRange: [0, MAX_DRAG * 0.25],
//     outputRange: [1, 0],
//     extrapolate: "clamp",
//   });

//   const ballRotate = dragX.interpolate({
//     inputRange: [0, MAX_DRAG],
//     outputRange: ["0deg", "360deg"],
//     extrapolate: "clamp",
//   });

//   const snapBack = () =>
//     Animated.spring(dragX, {
//       toValue: 0,
//       useNativeDriver: false,
//       friction: 6,
//       tension: 120,
//     }).start();

//   const snapToEnd = () =>
//     Animated.spring(dragX, {
//       toValue: MAX_DRAG,
//       useNativeDriver: false,
//       friction: 7,
//       tension: 80,
//     }).start(() => {
//       Vibration.vibrate(50);
//       setTimeout(onLocked, 120);
//     });

//   const pan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => enabled && !locked.current,
//       onMoveShouldSetPanResponder: () => enabled && !locked.current,
//       onPanResponderMove: (_, g) => {
//         dragX.setValue(Math.max(0, Math.min(g.dx, MAX_DRAG)));
//       },
//       onPanResponderRelease: (_, g) => {
//         if (g.dx >= LOCK_THRESH) {
//           locked.current = true;
//           snapToEnd();
//         } else {
//           snapBack();
//         }
//       },
//       onPanResponderTerminate: () => {
//         if (!locked.current) snapBack();
//       },
//     }),
//   ).current;

//   return (
//     <View style={[s.track, !enabled && s.trackDisabled]}>
//       {/* Sliding green fill behind everything */}
//       <Animated.View style={[s.fill, { width: fillWidth }]} />

//       {/* Centred label fades out as ball moves */}
//       <Animated.Text
//         pointerEvents="none"
//         style={[s.trackLabel, { opacity: labelOpacity }]}
//       >
//         {enabled ? "Swipe to lock in  →" : "Select all 3 categories"}
//       </Animated.Text>

//       {/* Draggable football */}
//       <Animated.View
//         style={[
//           s.ball,
//           !enabled && s.ballDisabled,
//           { transform: [{ translateX: dragX }, { rotate: ballRotate }] },
//         ]}
//         {...(enabled ? pan.panHandlers : {})}
//       >
//         <Text style={s.ballEmoji}>⚽</Text>
//       </Animated.View>
//     </View>
//   );
// };

// // ─── Category Slot ────────────────────────────────────────────────────────────

// const CategorySlot = ({
//   category,
//   player,
//   onPress,
// }: {
//   category: Category;
//   player: Player | null;
//   onPress: () => void;
// }) => {
//   const meta = CAT_META[category];
//   return (
//     <TouchableOpacity
//       style={[s.slot, player && { borderColor: meta.color }]}
//       onPress={onPress}
//       activeOpacity={0.8}
//     >
//       <Text style={s.slotEmoji}>{meta.emoji}</Text>
//       <View style={s.slotInfo}>
//         <Text style={[s.slotCat, { color: meta.color }]}>{meta.label}</Text>
//         {player ? (
//           <Text style={s.slotPlayer}>{player.name}</Text>
//         ) : (
//           <Text style={s.slotEmpty}>Tap to select player</Text>
//         )}
//         {player && <Text style={s.slotTeam}>{player.team}</Text>}
//       </View>
//       {player && (
//         <View style={[s.posPill, { backgroundColor: meta.bg }]}>
//           <Text style={[s.posPillText, { color: meta.color }]}>
//             {player.position.substring(0, 3).toUpperCase()}
//           </Text>
//         </View>
//       )}
//     </TouchableOpacity>
//   );
// };

// // ─── Player Picker Modal ──────────────────────────────────────────────────────

// const PlayerPickerModal = ({
//   visible,
//   category,
//   picks,
//   onSelect,
//   onClose,
// }: {
//   visible: boolean;
//   category: Category | null;
//   picks: Omit<UserPicks, "userId" | "gameId">;
//   onSelect: (cat: Category, player: Player) => void;
//   onClose: () => void;
// }) => {
//   const getUsedCount = (id: string) =>
//     (["defense", "passing", "attacking"] as Category[]).filter(
//       (c) => picks[c]?.id === id,
//     ).length;

//   return (
//     <Modal
//       visible={visible}
//       animationType="slide"
//       presentationStyle="pageSheet"
//     >
//       <View style={s.modal}>
//         <View style={s.modalHeader}>
//           <View>
//             {category && (
//               <Text
//                 style={[s.modalEyebrow, { color: CAT_META[category].color }]}
//               >
//                 {CAT_META[category].emoji} {CAT_META[category].label}
//               </Text>
//             )}
//             <Text style={s.modalTitle}>SELECT PLAYER</Text>
//           </View>
//           <TouchableOpacity style={s.modalClose} onPress={onClose}>
//             <Text style={s.modalCloseText}>✕</Text>
//           </TouchableOpacity>
//         </View>

//         <ScrollView>
//           {["Arsenal", "Liverpool"].map((team) => (
//             <View key={team}>
//               <Text style={s.teamHeader}>{team}</Text>
//               {ALL_PLAYERS.filter((p) => p.team === team).map((player) => {
//                 const used = getUsedCount(player.id);
//                 const disabled = used >= GAME_RULES.maxCategoriesPerPlayer;
//                 return (
//                   <TouchableOpacity
//                     key={player.id}
//                     style={[s.playerRow, disabled && s.playerRowDisabled]}
//                     activeOpacity={0.7}
//                     disabled={disabled}
//                     onPress={() => {
//                       if (category) {
//                         onSelect(category, player);
//                         onClose();
//                       }
//                     }}
//                   >
//                     <View style={s.shirtNum}>
//                       <Text style={s.shirtNumText}>{player.shirtNumber}</Text>
//                     </View>
//                     <View style={s.playerInfo}>
//                       <Text style={s.playerName}>{player.name}</Text>
//                       <Text style={s.playerMeta}>
//                         {player.position} · {team}
//                       </Text>
//                     </View>
//                     {used > 0 && category && (
//                       <View
//                         style={[
//                           s.usedBadge,
//                           { backgroundColor: CAT_META[category].bg },
//                         ]}
//                       >
//                         <Text
//                           style={[
//                             s.usedBadgeText,
//                             { color: CAT_META[category].color },
//                           ]}
//                         >
//                           {used}/2
//                         </Text>
//                       </View>
//                     )}
//                   </TouchableOpacity>
//                 );
//               })}
//             </View>
//           ))}
//         </ScrollView>
//       </View>
//     </Modal>
//   );
// };

// // ─── Screen ───────────────────────────────────────────────────────────────────

// export default function PicksScreen() {
//   const [picks, setPicks] = useState<Omit<UserPicks, "userId" | "gameId">>({
//     defense: null,
//     passing: null,
//     attacking: null,
//   });
//   const [activeCat, setActiveCat] = useState<Category | null>(null);

//   const allFilled = !!(picks.defense && picks.passing && picks.attacking);

//   const uniquePlayers = [
//     ...new Set(
//       (["defense", "passing", "attacking"] as Category[])
//         .map((c) => picks[c])
//         .filter(Boolean)
//         .map((p) => p!.id),
//     ),
//   ].map(
//     (id) =>
//       (["defense", "passing", "attacking"] as Category[])
//         .map((c) => picks[c])
//         .find((p) => p?.id === id)!,
//   );

//   return (
//     <SafeAreaView style={s.container} edges={["top"]}>
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: 140 }}
//       >
//         <View style={s.header}>
//           <TouchableOpacity onPress={() => router.back()}>
//             <Text style={s.back}>← Back</Text>
//           </TouchableOpacity>
//           <Text style={s.eyebrow}>Matchday 28</Text>
//           <Text style={s.title}>YOUR{"\n"}PICKS</Text>
//         </View>

//         <View style={s.matchBar}>
//           <Text style={s.matchBarLabel}>Arsenal vs Liverpool</Text>
//           <Text style={s.matchBarTime}>Today · 20:45</Text>
//         </View>

//         <View style={s.hint}>
//           <Text style={s.hintText}>
//             💡 One player per category. A player can cover up to 2 categories.
//           </Text>
//         </View>

//         {(["defense", "passing", "attacking"] as Category[]).map((cat) => (
//           <CategorySlot
//             key={cat}
//             category={cat}
//             player={picks[cat]}
//             onPress={() => setActiveCat(cat)}
//           />
//         ))}

//         {uniquePlayers.length > 0 && (
//           <View style={s.summary}>
//             <Text style={s.summaryTitle}>
//               Your Selection · {uniquePlayers.length} player
//               {uniquePlayers.length > 1 ? "s" : ""}
//             </Text>
//             {uniquePlayers.map((p) => {
//               const cats = (["defense", "passing", "attacking"] as Category[])
//                 .filter((c) => picks[c]?.id === p.id)
//                 .map((c) => CAT_META[c].label)
//                 .join(" + ");
//               return (
//                 <View key={p.id} style={s.summaryRow}>
//                   <Text style={s.summaryName}>{p.name}</Text>
//                   <Text style={s.summaryCats}>{cats}</Text>
//                 </View>
//               );
//             })}
//           </View>
//         )}
//       </ScrollView>

//       {/* Fixed footer with swipe-to-lock */}
//       <View style={s.footer}>
//         <SwipeToLock
//           enabled={allFilled}
//           onLocked={() => router.push("/tabs/games")}
//         />
//       </View>

//       <PlayerPickerModal
//         visible={!!activeCat}
//         category={activeCat}
//         picks={picks}
//         onSelect={(cat, player) =>
//           setPicks((prev) => ({ ...prev, [cat]: player }))
//         }
//         onClose={() => setActiveCat(null)}
//       />
//     </SafeAreaView>
//   );
// }

// // ─── Styles ───────────────────────────────────────────────────────────────────

// const s = StyleSheet.create({
//   container: { flex: 1, backgroundColor: COLORS.bg.primary },

//   header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
//   back: { color: COLORS.accent.primary, fontSize: 15, marginBottom: 16 },
//   eyebrow: {
//     fontSize: 11,
//     fontWeight: "700",
//     letterSpacing: 2,
//     textTransform: "uppercase",
//     color: COLORS.text.muted,
//     marginBottom: 6,
//   },
//   title: {
//     fontSize: 40,
//     fontWeight: "800",
//     color: COLORS.text.primary,
//     lineHeight: 44,
//     letterSpacing: 0.5,
//   },

//   matchBar: {
//     marginHorizontal: 16,
//     marginBottom: 14,
//     backgroundColor: COLORS.bg.card,
//     borderRadius: 14,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: COLORS.border.default,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   matchBarLabel: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: COLORS.text.primary,
//   },
//   matchBarTime: {
//     fontSize: 13,
//     fontWeight: "600",
//     color: COLORS.accent.warning,
//   },

//   hint: {
//     marginHorizontal: 16,
//     marginBottom: 14,
//     backgroundColor: COLORS.accent.warning + "12",
//     borderRadius: 10,
//     padding: 12,
//     borderWidth: 1,
//     borderColor: COLORS.accent.warning + "30",
//   },
//   hintText: { fontSize: 12, color: COLORS.accent.warning, lineHeight: 18 },

//   slot: {
//     marginHorizontal: 16,
//     marginBottom: 10,
//     backgroundColor: COLORS.bg.card,
//     borderRadius: 16,
//     padding: 16,
//     borderWidth: 1.5,
//     borderColor: COLORS.border.default,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   slotEmoji: { fontSize: 26, marginRight: 14 },
//   slotInfo: { flex: 1 },
//   slotCat: {
//     fontSize: 10,
//     fontWeight: "700",
//     letterSpacing: 1.5,
//     textTransform: "uppercase",
//   },
//   slotPlayer: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: COLORS.text.primary,
//     marginTop: 2,
//   },
//   slotEmpty: { fontSize: 14, color: COLORS.text.muted, marginTop: 2 },
//   slotTeam: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
//   posPill: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
//   posPillText: { fontSize: 11, fontWeight: "700" },

//   summary: {
//     marginHorizontal: 16,
//     padding: 16,
//     backgroundColor: COLORS.bg.card,
//     borderRadius: 14,
//     borderWidth: 1,
//     borderColor: COLORS.border.default,
//   },
//   summaryTitle: {
//     fontSize: 10,
//     fontWeight: "700",
//     letterSpacing: 1.5,
//     textTransform: "uppercase",
//     color: COLORS.text.muted,
//     marginBottom: 10,
//   },
//   summaryRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingVertical: 4,
//   },
//   summaryName: { fontSize: 13, fontWeight: "600", color: COLORS.text.primary },
//   summaryCats: { fontSize: 13, color: COLORS.text.muted },

//   // ── Footer ──────────────────────────────────────────────────────────────────
//   footer: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     paddingVertical: 20,
//     paddingHorizontal: 20,
//     backgroundColor: COLORS.bg.primary,
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border.default,
//     alignItems: "center",
//   },

//   // ── Swipe track ─────────────────────────────────────────────────────────────
//   track: {
//     width: TRACK_WIDTH,
//     height: BALL_SIZE + TRACK_PAD * 2,
//     backgroundColor: COLORS.bg.elevated,
//     borderRadius: (BALL_SIZE + TRACK_PAD * 2) / 2,
//     borderWidth: 1,
//     borderColor: COLORS.border.default,
//     justifyContent: "center",
//     overflow: "hidden",
//   },
//   trackDisabled: { opacity: 0.4 },

//   fill: {
//     position: "absolute",
//     left: 0,
//     top: 0,
//     bottom: 0,
//     backgroundColor: COLORS.accent.success + "35",
//     borderRadius: (BALL_SIZE + TRACK_PAD * 2) / 2,
//   },

//   trackLabel: {
//     position: "absolute",
//     width: "100%",
//     textAlign: "center",
//     fontSize: 13,
//     fontWeight: "700",
//     color: COLORS.text.muted,
//     letterSpacing: 0.3,
//   },

//   ball: {
//     position: "absolute",
//     left: TRACK_PAD,
//     width: BALL_SIZE,
//     height: BALL_SIZE,
//     borderRadius: BALL_SIZE / 2,
//     backgroundColor: COLORS.accent.success,
//     alignItems: "center",
//     justifyContent: "center",
//     elevation: 6,
//     shadowColor: COLORS.accent.success,
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.45,
//     shadowRadius: 6,
//   },
//   ballDisabled: { backgroundColor: COLORS.bg.card },
//   ballEmoji: { fontSize: 28 },

//   // ── Modal ────────────────────────────────────────────────────────────────────
//   modal: { flex: 1, backgroundColor: COLORS.bg.primary },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 20,
//     paddingTop: 52,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.border.default,
//   },
//   modalEyebrow: {
//     fontSize: 11,
//     fontWeight: "700",
//     letterSpacing: 1.5,
//     textTransform: "uppercase",
//     marginBottom: 4,
//   },
//   modalTitle: {
//     fontSize: 28,
//     fontWeight: "800",
//     color: COLORS.text.primary,
//     letterSpacing: 0.5,
//   },
//   modalClose: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: COLORS.bg.card,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   modalCloseText: { fontSize: 16, color: COLORS.text.secondary },

//   teamHeader: {
//     fontSize: 11,
//     fontWeight: "700",
//     letterSpacing: 2,
//     textTransform: "uppercase",
//     color: COLORS.text.muted,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     backgroundColor: COLORS.bg.secondary,
//   },
//   playerRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 14,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.border.default,
//   },
//   playerRowDisabled: { opacity: 0.35 },
//   shirtNum: {
//     width: 30,
//     height: 30,
//     borderRadius: 8,
//     backgroundColor: COLORS.bg.elevated,
//     alignItems: "center",
//     justifyContent: "center",
//     marginRight: 12,
//   },
//   shirtNumText: {
//     fontSize: 12,
//     fontWeight: "700",
//     color: COLORS.text.secondary,
//   },
//   playerInfo: { flex: 1 },
//   playerName: { fontSize: 15, fontWeight: "600", color: COLORS.text.primary },
//   playerMeta: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
//   usedBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
//   usedBadgeText: { fontSize: 11, fontWeight: "700" },
// });
import { COLORS, GAME_RULES } from "@/constants";
import { MOCK_SQUAD_ARSENAL, MOCK_SQUAD_LIVERPOOL } from "@/constants/mockData";
import { Category, Player, UserPicks } from "@/types";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Animated,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
  State,
} from "react-native-gesture-handler";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

// TODO: replace MOCK_SQUAD_* with useSquad(teamId) from @/hooks

// ─── Swipe-to-lock constants ──────────────────────────────────────────────────

const TRACK_WIDTH = 300;
const BALL_SIZE = 56;
const TRACK_PAD = 4;
const MAX_DRAG = TRACK_WIDTH - BALL_SIZE - TRACK_PAD * 2;
const LOCK_THRESH = MAX_DRAG * 0.82;

// ─── Data ─────────────────────────────────────────────────────────────────────

const ALL_PLAYERS = [...MOCK_SQUAD_ARSENAL, ...MOCK_SQUAD_LIVERPOOL];

const CAT_META: Record<
  Category,
  { label: string; emoji: string; color: string; bg: string }
> = {
  defense: {
    label: "Defense",
    emoji: "🛡️",
    color: COLORS.category.defense,
    bg: COLORS.category.defense + "22",
  },
  passing: {
    label: "Passing",
    emoji: "🎯",
    color: COLORS.category.passing,
    bg: COLORS.category.passing + "22",
  },
  attacking: {
    label: "Attacking",
    emoji: "⚽",
    color: COLORS.category.attacking,
    bg: COLORS.category.attacking + "22",
  },
};

// ─── Swipe to Lock ─────────────────────────────────────────────────────────────
// Uses PanGestureHandler from react-native-gesture-handler instead of
// PanResponder — RNGH wins gesture priority over ScrollView on Android reliably.

const SwipeToLock = ({
  enabled,
  onLocked,
}: {
  enabled: boolean;
  onLocked: () => void;
}) => {
  const dragX = useRef(new Animated.Value(0)).current;
  const offsetX = useRef(0);
  const locked = useRef(false);

  const fillWidth = dragX.interpolate({
    inputRange: [0, MAX_DRAG],
    outputRange: [BALL_SIZE + TRACK_PAD * 2, TRACK_WIDTH],
    extrapolate: "clamp",
  });

  const labelOpacity = dragX.interpolate({
    inputRange: [0, MAX_DRAG * 0.25],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const ballRotate = dragX.interpolate({
    inputRange: [0, MAX_DRAG],
    outputRange: ["0deg", "360deg"],
    extrapolate: "clamp",
  });

  const snapBack = () =>
    Animated.spring(dragX, {
      toValue: 0,
      useNativeDriver: false,
      friction: 6,
      tension: 120,
    }).start(() => {
      offsetX.current = 0;
    });

  const snapToEnd = () =>
    Animated.spring(dragX, {
      toValue: MAX_DRAG,
      useNativeDriver: false,
      friction: 7,
      tension: 80,
    }).start(() => {
      Vibration.vibrate(50);
      setTimeout(onLocked, 150);
    });

  const onGestureEvent = (e: PanGestureHandlerGestureEvent) => {
    if (!enabled || locked.current) return;
    const x = Math.max(0, Math.min(e.nativeEvent.translationX, MAX_DRAG));
    dragX.setValue(x);
  };

  const onHandlerStateChange = (e: PanGestureHandlerGestureEvent) => {
    if (!enabled || locked.current) return;

    if (
      e.nativeEvent.state === State.END ||
      e.nativeEvent.state === State.CANCELLED
    ) {
      if (e.nativeEvent.translationX >= LOCK_THRESH) {
        locked.current = true;
        snapToEnd();
      } else {
        snapBack();
      }
    }
  };

  return (
    <View style={[s.track, !enabled && s.trackDisabled]}>
      {/* Green fill */}
      <Animated.View style={[s.fill, { width: fillWidth }]} />

      {/* Label fades out as ball moves */}
      <Animated.Text
        pointerEvents="none"
        style={[s.trackLabel, { opacity: labelOpacity }]}
      >
        {enabled ? "Swipe to lock in  →" : "Select all 3 categories"}
      </Animated.Text>

      {/* Draggable football — PanGestureHandler wraps just the ball */}
      <PanGestureHandler
        enabled={enabled && !locked.current}
        activeOffsetX={[-2, 2]} // activate on tiny horizontal movement
        failOffsetY={[-8, 8]} // fail if clearly a vertical scroll
        onGestureEvent={onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
      >
        <Animated.View
          style={[
            s.ball,
            !enabled && s.ballDisabled,
            { transform: [{ translateX: dragX }, { rotate: ballRotate }] },
          ]}
        >
          <Text style={s.ballEmoji}>⚽</Text>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

// ─── Category Slot ────────────────────────────────────────────────────────────

const CategorySlot = ({
  category,
  player,
  onPress,
}: {
  category: Category;
  player: Player | null;
  onPress: () => void;
}) => {
  const meta = CAT_META[category];
  return (
    <TouchableOpacity
      style={[s.slot, player && { borderColor: meta.color }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={s.slotEmoji}>{meta.emoji}</Text>
      <View style={s.slotInfo}>
        <Text style={[s.slotCat, { color: meta.color }]}>{meta.label}</Text>
        {player ? (
          <Text style={s.slotPlayer}>{player.name}</Text>
        ) : (
          <Text style={s.slotEmpty}>Tap to select player</Text>
        )}
        {player && <Text style={s.slotTeam}>{player.team}</Text>}
      </View>
      {player && (
        <View style={[s.posPill, { backgroundColor: meta.bg }]}>
          <Text style={[s.posPillText, { color: meta.color }]}>
            {player.position.substring(0, 3).toUpperCase()}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

// ─── Player Picker Modal ──────────────────────────────────────────────────────

const PlayerPickerModal = ({
  visible,
  category,
  picks,
  onSelect,
  onClose,
}: {
  visible: boolean;
  category: Category | null;
  picks: Omit<UserPicks, "userId" | "gameId">;
  onSelect: (cat: Category, player: Player) => void;
  onClose: () => void;
}) => {
  const getUsedCount = (id: string) =>
    (["defense", "passing", "attacking"] as Category[]).filter(
      (c) => picks[c]?.id === id,
    ).length;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={s.modal}>
        <View style={s.modalHeader}>
          <View>
            {category && (
              <Text
                style={[s.modalEyebrow, { color: CAT_META[category].color }]}
              >
                {CAT_META[category].emoji} {CAT_META[category].label}
              </Text>
            )}
            <Text style={s.modalTitle}>SELECT PLAYER</Text>
          </View>
          <TouchableOpacity style={s.modalClose} onPress={onClose}>
            <Text style={s.modalCloseText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView>
          {["Arsenal", "Liverpool"].map((team) => (
            <View key={team}>
              <Text style={s.teamHeader}>{team}</Text>
              {ALL_PLAYERS.filter((p) => p.team === team).map((player) => {
                const used = getUsedCount(player.id);
                const disabled = used >= GAME_RULES.maxCategoriesPerPlayer;
                return (
                  <TouchableOpacity
                    key={player.id}
                    style={[s.playerRow, disabled && s.playerRowDisabled]}
                    activeOpacity={0.7}
                    disabled={disabled}
                    onPress={() => {
                      if (category) {
                        onSelect(category, player);
                        onClose();
                      }
                    }}
                  >
                    <View style={s.shirtNum}>
                      <Text style={s.shirtNumText}>{player.shirtNumber}</Text>
                    </View>
                    <View style={s.playerInfo}>
                      <Text style={s.playerName}>{player.name}</Text>
                      <Text style={s.playerMeta}>
                        {player.position} · {team}
                      </Text>
                    </View>
                    {used > 0 && category && (
                      <View
                        style={[
                          s.usedBadge,
                          { backgroundColor: CAT_META[category].bg },
                        ]}
                      >
                        <Text
                          style={[
                            s.usedBadgeText,
                            { color: CAT_META[category].color },
                          ]}
                        >
                          {used}/2
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function PicksScreen() {
  const { bottom: bottomInset } = useSafeAreaInsets();

  const [picks, setPicks] = useState<Omit<UserPicks, "userId" | "gameId">>({
    defense: null,
    passing: null,
    attacking: null,
  });
  const [activeCat, setActiveCat] = useState<Category | null>(null);

  const allFilled = !!(picks.defense && picks.passing && picks.attacking);
  const footerHeight = 20 + (BALL_SIZE + TRACK_PAD * 2) + 20 + bottomInset;

  const uniquePlayers = [
    ...new Set(
      (["defense", "passing", "attacking"] as Category[])
        .map((c) => picks[c])
        .filter(Boolean)
        .map((p) => p!.id),
    ),
  ].map(
    (id) =>
      (["defense", "passing", "attacking"] as Category[])
        .map((c) => picks[c])
        .find((p) => p?.id === id)!,
  );

  return (
    <SafeAreaView style={s.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: footerHeight + 16 }}
      >
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={s.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={s.eyebrow}>Matchday 28</Text>
          <Text style={s.title}>YOUR{"\n"}PICKS</Text>
        </View>

        <View style={s.matchBar}>
          <Text style={s.matchBarLabel}>Arsenal vs Liverpool</Text>
          <Text style={s.matchBarTime}>Today · 20:45</Text>
        </View>

        <View style={s.hint}>
          <Text style={s.hintText}>
            💡 One player per category. A player can cover up to 2 categories.
          </Text>
        </View>

        {(["defense", "passing", "attacking"] as Category[]).map((cat) => (
          <CategorySlot
            key={cat}
            category={cat}
            player={picks[cat]}
            onPress={() => setActiveCat(cat)}
          />
        ))}

        {uniquePlayers.length > 0 && (
          <View style={s.summary}>
            <Text style={s.summaryTitle}>
              Your Selection · {uniquePlayers.length} player
              {uniquePlayers.length > 1 ? "s" : ""}
            </Text>
            {uniquePlayers.map((p) => {
              const cats = (["defense", "passing", "attacking"] as Category[])
                .filter((c) => picks[c]?.id === p.id)
                .map((c) => CAT_META[c].label)
                .join(" + ");
              return (
                <View key={p.id} style={s.summaryRow}>
                  <Text style={s.summaryName}>{p.name}</Text>
                  <Text style={s.summaryCats}>{cats}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: bottomInset + 16 }]}>
        <SwipeToLock
          enabled={allFilled}
          onLocked={() => router.push("/tabs/games")}
        />
      </View>

      <PlayerPickerModal
        visible={!!activeCat}
        category={activeCat}
        picks={picks}
        onSelect={(cat, player) =>
          setPicks((prev) => ({ ...prev, [cat]: player }))
        }
        onClose={() => setActiveCat(null)}
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg.primary },

  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  back: { color: COLORS.accent.primary, fontSize: 15, marginBottom: 16 },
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

  matchBar: {
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: COLORS.bg.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  matchBarLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text.primary,
  },
  matchBarTime: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.accent.warning,
  },

  hint: {
    marginHorizontal: 16,
    marginBottom: 14,
    backgroundColor: COLORS.accent.warning + "12",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.accent.warning + "30",
  },
  hintText: { fontSize: 12, color: COLORS.accent.warning, lineHeight: 18 },

  slot: {
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: COLORS.bg.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border.default,
    flexDirection: "row",
    alignItems: "center",
  },
  slotEmoji: { fontSize: 26, marginRight: 14 },
  slotInfo: { flex: 1 },
  slotCat: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  slotPlayer: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text.primary,
    marginTop: 2,
  },
  slotEmpty: { fontSize: 14, color: COLORS.text.muted, marginTop: 2 },
  slotTeam: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
  posPill: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  posPillText: { fontSize: 11, fontWeight: "700" },

  summary: {
    marginHorizontal: 16,
    padding: 16,
    backgroundColor: COLORS.bg.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border.default,
  },
  summaryTitle: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  summaryName: { fontSize: 13, fontWeight: "600", color: COLORS.text.primary },
  summaryCats: { fontSize: 13, color: COLORS.text.muted },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 16,
    paddingHorizontal: 20,
    backgroundColor: COLORS.bg.primary,
    borderTopWidth: 1,
    borderTopColor: COLORS.border.default,
    alignItems: "center",
  },

  track: {
    width: TRACK_WIDTH,
    height: BALL_SIZE + TRACK_PAD * 2,
    backgroundColor: COLORS.bg.elevated,
    borderRadius: (BALL_SIZE + TRACK_PAD * 2) / 2,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    justifyContent: "center",
    overflow: "hidden",
  },
  trackDisabled: { opacity: 0.4 },

  fill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: COLORS.accent.success + "35",
    borderRadius: (BALL_SIZE + TRACK_PAD * 2) / 2,
  },

  trackLabel: {
    position: "absolute",
    width: "100%",
    textAlign: "center",
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text.muted,
    letterSpacing: 0.3,
  },

  ball: {
    position: "absolute",
    left: TRACK_PAD,
    width: BALL_SIZE,
    height: BALL_SIZE,
    borderRadius: BALL_SIZE / 2,
    backgroundColor: COLORS.accent.success,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: COLORS.accent.success,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
  },
  ballDisabled: { backgroundColor: COLORS.bg.card },
  ballEmoji: { fontSize: 28 },

  modal: { flex: 1, backgroundColor: COLORS.bg.primary },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingTop: 52,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.default,
  },
  modalEyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text.primary,
    letterSpacing: 0.5,
  },
  modalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bg.card,
    alignItems: "center",
    justifyContent: "center",
  },
  modalCloseText: { fontSize: 16, color: COLORS.text.secondary },

  teamHeader: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    color: COLORS.text.muted,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: COLORS.bg.secondary,
  },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.default,
  },
  playerRowDisabled: { opacity: 0.35 },
  shirtNum: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: COLORS.bg.elevated,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  shirtNumText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text.secondary,
  },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 15, fontWeight: "600", color: COLORS.text.primary },
  playerMeta: { fontSize: 11, color: COLORS.text.muted, marginTop: 2 },
  usedBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  usedBadgeText: { fontSize: 11, fontWeight: "700" },
});
