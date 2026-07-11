"use client";

import { create } from "zustand";
import type { CityId, QuestCategory } from "@/lib/types";

export type CityFilter = "all" | CityId;
export type CategoryFilter = "all" | QuestCategory;

interface QuestoState {
  // filters
  selectedCity: CityFilter;
  selectedCategory: CategoryFilter;
  // dialogs
  activeQuestId: string | null;
  detailOpen: boolean;
  bookingQuestId: string | null;
  reviewsQuestId: string | null;
  // mobile nav
  mobileNavOpen: boolean;
  // actions
  setSelectedCity: (c: CityFilter) => void;
  setSelectedCategory: (c: CategoryFilter) => void;
  openQuestDetail: (id: string) => void;
  closeQuestDetail: () => void;
  openBooking: (id: string) => void;
  closeBooking: () => void;
  openReviews: (id: string) => void;
  closeReviews: () => void;
  setMobileNavOpen: (open: boolean) => void;
}

export const useQuestoStore = create<QuestoState>((set) => ({
  selectedCity: "all",
  selectedCategory: "all",
  activeQuestId: null,
  detailOpen: false,
  bookingQuestId: null,
  reviewsQuestId: null,
  mobileNavOpen: false,
  setSelectedCity: (c) => set({ selectedCity: c }),
  setSelectedCategory: (c) => set({ selectedCategory: c }),
  openQuestDetail: (id) => set({ activeQuestId: id, detailOpen: true }),
  closeQuestDetail: () => set({ detailOpen: false, activeQuestId: null }),
  openBooking: (id) => set({ bookingQuestId: id }),
  closeBooking: () => set({ bookingQuestId: null }),
  openReviews: (id) => set({ reviewsQuestId: id }),
  closeReviews: () => set({ reviewsQuestId: null }),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
