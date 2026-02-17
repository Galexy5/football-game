import { ScoringConfig } from "@/types";

// ─── Theme ────────────────────────────────────────────────────────────────────

export const COLORS = {
  // Backgrounds
  bg: {
    primary: "#0A0A0F",
    secondary: "#12121A",
    card: "#1A1A26",
    elevated: "#22223A",
  },
  // Accents
  accent: {
    primary: "#6C63FF", // Electric violet
    secondary: "#FF6584", // Coral
    success: "#43E97B", // Green
    warning: "#FFD93D", // Amber
    danger: "#FF4D4D", // Red
  },
  // Categories
  category: {
    defense: "#4ECDC4", // Teal
    passing: "#6C63FF", // Violet
    attacking: "#FF6584", // Coral
  },
  // Text
  text: {
    primary: "#F0F0FF",
    secondary: "#9090B0",
    muted: "#505070",
  },
  // Border
  border: {
    default: "#2A2A40",
    active: "#6C63FF",
  },
} as const;

export const FONTS = {
  heading: "SpaceGrotesk_700Bold",
  subheading: "SpaceGrotesk_600SemiBold",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  mono: "JetBrainsMono_400Regular",
} as const;

// ─── Default Scoring Config ────────────────────────────────────────────────────

export const DEFAULT_SCORING_CONFIG: ScoringConfig = {
  defense: {
    outfield: {
      tackle: 3,
      interception: 3,
      clearance: 1,
      block: 1,
      yellowCard: -4,
      redCard: -8,
      ownGoal: -5,
    },
    goalkeeper: {
      save: 3,
      penaltySave: 6,
      cleanSheet: 8,
      goalConceded: -3,
    },
  },
  passing: {
    completionRate: {
      tier1: { min: 90, points: 6 },
      tier2: { min: 80, points: 4 },
      tier3: { min: 70, points: 2 },
      tier4: { points: 0 },
    },
    keyPass: 2,
    assist: 5,
    dispossession: -2,
  },
  attacking: {
    goal: 6,
    shotOnTarget: 2,
    shotOnPost: 3,
    shotOffTarget: -1,
    shotBlocked: -1,
    assist: 4,
    penaltyMissed: -4,
  },
  rules: {
    earlySubstitutionCutoff: 60,
    earlySubstitutionMultiplier: 0.5,
  },
};

// ─── Game Rules ────────────────────────────────────────────────────────────────

export const GAME_RULES = {
  maxCategoriesPerPlayer: 2,
  categoriesCount: 3,
  categories: ["defense", "passing", "attacking"] as const,
} as const;

// ─── API ──────────────────────────────────────────────────────────────────────

export const API = {
  BASE_URL: "https://v3.football.api-sports.io",
  // Store your key in .env — never hardcode it
  KEY_ENV: "EXPO_PUBLIC_API_FOOTBALL_KEY",
} as const;

// ─── Storage Keys ──────────────────────────────────────────────────────────────

export const STORAGE_KEYS = {
  USER: "user",
  GAMES: "games",
  SCORING_CONFIG: "scoring_config",
  CURRENT_GAME: "current_game",
} as const;
