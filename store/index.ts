import { DEFAULT_SCORING_CONFIG, STORAGE_KEYS } from "@/constants";
import {
  Game,
  GameParticipant,
  Match,
  ScoringConfig,
  User,
  UserPicks,
} from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

// ─── AsyncStorage adapter for Zustand ─────────────────────────────────────────
// Using AsyncStorage instead of MMKV so the app runs in Expo Go without
// a custom native build. Swap back to MMKV when building for production.

// ─── User Store ───────────────────────────────────────────────────────────────

interface UserState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: STORAGE_KEYS.USER,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

// ─── Game Store ───────────────────────────────────────────────────────────────

interface GameState {
  games: Game[];
  currentGame: Game | null;

  // Actions
  createGame: (match: Match, participants: GameParticipant[]) => Game;
  setCurrentGame: (game: Game | null) => void;
  updatePicks: (gameId: string, userId: string, picks: UserPicks) => void;
  updateParticipantScore: (
    gameId: string,
    participant: GameParticipant,
  ) => void;
  getGameById: (id: string) => Game | undefined;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      games: [],
      currentGame: null,

      createGame: (match, participants) => {
        const newGame: Game = {
          id: `game_${Date.now()}`,
          match,
          participants,
          createdBy: participants[0]?.userId ?? "unknown",
          createdAt: new Date(),
          status: match.status,
        };
        set((state) => ({
          games: [...state.games, newGame],
          currentGame: newGame,
        }));
        return newGame;
      },

      setCurrentGame: (game) => set({ currentGame: game }),

      updatePicks: (gameId, userId, picks) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? {
                  ...g,
                  participants: g.participants.map((p) =>
                    p.userId === userId ? { ...p, picks } : p,
                  ),
                }
              : g,
          ),
        }));
      },

      updateParticipantScore: (gameId, updatedParticipant) => {
        set((state) => ({
          games: state.games.map((g) =>
            g.id === gameId
              ? {
                  ...g,
                  participants: g.participants.map((p) =>
                    p.userId === updatedParticipant.userId
                      ? updatedParticipant
                      : p,
                  ),
                }
              : g,
          ),
        }));
      },

      getGameById: (id) => get().games.find((g) => g.id === id),
    }),
    {
      name: STORAGE_KEYS.GAMES,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

// ─── Config Store ─────────────────────────────────────────────────────────────

interface ConfigState {
  scoringConfig: ScoringConfig;
  updateScoringConfig: (config: Partial<ScoringConfig>) => void;
  resetScoringConfig: () => void;
}

export const useConfigStore = create<ConfigState>()(
  persist(
    (set) => ({
      scoringConfig: DEFAULT_SCORING_CONFIG,
      updateScoringConfig: (config) =>
        set((state) => ({
          scoringConfig: { ...state.scoringConfig, ...config },
        })),
      resetScoringConfig: () => set({ scoringConfig: DEFAULT_SCORING_CONFIG }),
    }),
    {
      name: STORAGE_KEYS.SCORING_CONFIG,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
