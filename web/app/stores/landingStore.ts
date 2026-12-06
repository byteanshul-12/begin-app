import { create } from "zustand";
import type { JoiningRole } from "@shared";

interface LandingUiState {
  chairRole: JoiningRole;
  setChairRole: (role: JoiningRole) => void;
  bringsYouTab: "idea" | "build" | "curious";
  setBringsYouTab: (tab: "idea" | "build" | "curious") => void;
  activeFeatureId: string;
  setActiveFeatureId: (id: string) => void;
  activeScope: "campus" | "nearby" | "city";
  setActiveScope: (scope: "campus" | "nearby" | "city") => void;
  activeVentureId: string;
  setActiveVentureId: (id: string) => void;
  openFaqIndex: number | null;
  toggleFaqIndex: (index: number) => void;
  hoveredCampusSpot: string | null;
  setHoveredCampusSpot: (id: string | null) => void;
}

export const useLandingStore = create<LandingUiState>((set) => ({
  chairRole: "founder",
  setChairRole: (chairRole) => set({ chairRole }),
  bringsYouTab: "idea",
  setBringsYouTab: (bringsYouTab) => set({ bringsYouTab }),
  activeFeatureId: "discovery",
  setActiveFeatureId: (activeFeatureId) => set({ activeFeatureId }),
  activeScope: "campus",
  setActiveScope: (activeScope) => set({ activeScope }),
  activeVentureId: "hostel-laundry",
  setActiveVentureId: (activeVentureId) => set({ activeVentureId }),
  openFaqIndex: 0,
  toggleFaqIndex: (index) =>
    set((state) => ({
      openFaqIndex: state.openFaqIndex === index ? null : index,
    })),
  hoveredCampusSpot: null,
  setHoveredCampusSpot: (hoveredCampusSpot) => set({ hoveredCampusSpot }),
}));
