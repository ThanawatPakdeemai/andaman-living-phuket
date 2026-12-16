import { create } from "zustand";
import type { Category, Tx } from "@/data/properties";

export type CategoryFilter = "ทั้งหมด" | Category;
export type TxFilter = "ทั้งหมด" | Tx;

interface Filters {
  keyword: string;
  category: CategoryFilter;
  maxPrice: string; // "all" | number as string
  tx: TxFilter;
}

interface ListingState {
  draft: Filters; // what the search form shows
  applied: Filters; // what the list is filtered by (copied from draft on apply)
  modalId: string | null;
  contactTitle: string;
  setDraft: (patch: Partial<Filters>) => void;
  apply: () => void;
  setTx: (tx: TxFilter) => void;
  setCategory: (c: CategoryFilter) => void;
  reset: () => void;
  openModal: (id: string) => void;
  closeModal: () => void;
  setContactTitle: (t: string) => void;
}

const initial: Filters = { keyword: "", category: "ทั้งหมด", maxPrice: "all", tx: "ทั้งหมด" };

export const useListingStore = create<ListingState>((set) => ({
  draft: initial,
  applied: initial,
  modalId: null,
  contactTitle: "",
  setDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
  apply: () => set((s) => ({ applied: { ...s.draft } })),
  // Mirrors the mockup: tx / category changes re-apply the whole form immediately.
  setTx: (tx) => set((s) => ({ draft: { ...s.draft, tx }, applied: { ...s.draft, tx } })),
  setCategory: (category) => set((s) => ({ draft: { ...s.draft, category }, applied: { ...s.draft, category } })),
  reset: () => set({ draft: initial, applied: initial }),
  openModal: (id) => set({ modalId: id }),
  closeModal: () => set({ modalId: null }),
  setContactTitle: (contactTitle) => set({ contactTitle }),
}));
