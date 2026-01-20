import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ArtCategory = 'light' | 'sound' | 'magnetic' | null

interface Settings {
  qianwenApiKey: string
}

interface AppState {
  currentCategory: ArtCategory
  setCurrentCategory: (category: ArtCategory) => void
  settings: Settings
  setSettings: (settings: Partial<Settings>) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentCategory: null,
      setCurrentCategory: (category) => set({ currentCategory: category }),
      settings: {
        qianwenApiKey: '',
      },
      setSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
    }),
    {
      name: 'wuhua-sanjian-storage',
    }
  )
)
