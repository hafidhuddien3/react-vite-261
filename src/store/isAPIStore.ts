import { create } from "zustand"

export const useAPIStore = create<any>((set) => ({
  isAPI: [],
  toggleAPI: () =>
    set((state) => ({
      isAPI: !state.isAPI,
    })),
}))
