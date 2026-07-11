"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CityId, QuestCategory } from "@/lib/types";

export type CityFilter = "all" | CityId;
export type CategoryFilter = "all" | QuestCategory;

export interface PlayProgress {
  questId: string;
  currentStep: number; // 0-based index into steps
  completed: boolean;
  startedAt: number; // epoch ms
  completedAt?: number;
  earnedPoints: number;
}

interface QuestoState {
  // filters
  selectedCity: CityFilter;
  selectedCategory: CategoryFilter;
  // detail dialog
  activeQuestId: string | null;
  detailOpen: boolean;
  bookingQuestId: string | null;
  reviewsQuestId: string | null;
  // mobile nav
  mobileNavOpen: boolean;
  // cart + checkout
  cart: string[]; // quest ids
  cartOpen: boolean;
  checkoutOpen: boolean;
  // library (purchased)
  library: string[]; // quest ids purchased
  // play state
  playProgress: Record<string, PlayProgress>; // by questId
  playingQuestId: string | null;
  // actions — filters
  setSelectedCity: (c: CityFilter) => void;
  setSelectedCategory: (c: CategoryFilter) => void;
  // actions — detail dialog
  openQuestDetail: (id: string) => void;
  closeQuestDetail: () => void;
  openBooking: (id: string) => void;
  closeBooking: () => void;
  openReviews: (id: string) => void;
  closeReviews: () => void;
  setMobileNavOpen: (open: boolean) => void;
  // actions — cart
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  // actions — library
  checkout: () => void; // move cart → library, clear cart
  // actions — play
  startPlay: (id: string) => void;
  exitPlay: () => void;
  advanceStep: (id: string) => void;
  completePlay: (id: string, points: number) => void;
  resetPlay: (id: string) => void;
}

export const useQuestoStore = create<QuestoState>()(
  persist(
    (set, get) => ({
      selectedCity: "all",
      selectedCategory: "all",
      activeQuestId: null,
      detailOpen: false,
      bookingQuestId: null,
      reviewsQuestId: null,
      mobileNavOpen: false,
      cart: [],
      cartOpen: false,
      checkoutOpen: false,
      library: [],
      playProgress: {},
      playingQuestId: null,

      setSelectedCity: (c) => set({ selectedCity: c }),
      setSelectedCategory: (c) => set({ selectedCategory: c }),
      openQuestDetail: (id) => set({ activeQuestId: id, detailOpen: true }),
      closeQuestDetail: () => set({ detailOpen: false, activeQuestId: null }),
      openBooking: (id) => set({ bookingQuestId: id }),
      closeBooking: () => set({ bookingQuestId: null }),
      openReviews: (id) => set({ reviewsQuestId: id }),
      closeReviews: () => set({ reviewsQuestId: null }),
      setMobileNavOpen: (open) => set({ mobileNavOpen: open }),

      addToCart: (id) =>
        set((s) =>
          s.cart.includes(id) ? s : { cart: [...s.cart, id], cartOpen: true }
        ),
      removeFromCart: (id) =>
        set((s) => ({ cart: s.cart.filter((c) => c !== id) })),
      clearCart: () => set({ cart: [] }),
      setCartOpen: (open) => set({ cartOpen: open }),
      setCheckoutOpen: (open) => set({ checkoutOpen: open }),

      checkout: () =>
        set((s) => {
          const newLib = [...s.library];
          for (const id of s.cart) {
            if (!newLib.includes(id)) newLib.push(id);
          }
          return { library: newLib, cart: [], checkoutOpen: false };
        }),

      startPlay: (id) =>
        set((s) => {
          const progress = s.playProgress[id] ?? {
            questId: id,
            currentStep: 0,
            completed: false,
            startedAt: Date.now(),
            earnedPoints: 0,
          };
          return {
            playingQuestId: id,
            playProgress: { ...s.playProgress, [id]: progress },
          };
        }),
      exitPlay: () => set({ playingQuestId: null }),
      advanceStep: (id) =>
        set((s) => {
          const p = s.playProgress[id];
          if (!p) return s;
          return {
            playProgress: {
              ...s.playProgress,
              [id]: { ...p, currentStep: p.currentStep + 1 },
            },
          };
        }),
      completePlay: (id, points) =>
        set((s) => {
          const p = s.playProgress[id];
          if (!p) return s;
          return {
            playProgress: {
              ...s.playProgress,
              [id]: {
                ...p,
                currentStep: p.currentStep + 1, // advance past last step so finale shows
                completed: true,
                completedAt: Date.now(),
                earnedPoints: points,
              },
            },
          };
        }),
      resetPlay: (id) =>
        set((s) => ({
          playProgress: {
            ...s.playProgress,
            [id]: {
              questId: id,
              currentStep: 0,
              completed: false,
              startedAt: Date.now(),
              earnedPoints: 0,
            },
          },
        })),
    }),
    {
      name: "questo-store",
      // Only persist cart, library, playProgress (not transient UI state)
      partialize: (s) => ({
        cart: s.cart,
        library: s.library,
        playProgress: s.playProgress,
      }),
    }
  )
);

// Selectors (helper hooks)
export const useCartCount = () => useQuestoStore((s) => s.cart.length);
export const useLibraryCount = () => useQuestoStore((s) => s.library.length);
