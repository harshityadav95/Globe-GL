import { create } from 'zustand'
import { readUrlState } from '../lib/urlState'

type Store = {
  selectedId: string | null
  values: Record<string, any>
  setSelectedId: (id: string | null) => void
  setValues: (updater: Record<string, any> | ((prev: Record<string, any>) => Record<string, any>)) => void
  setValue: (key: string, value: any) => void
}

const initialUrl = (typeof window !== 'undefined') ? readUrlState() : {}

export const useStore = create<Store>((set) => ({
  selectedId: (initialUrl.ex as string | null) ?? null,
  values: (initialUrl.cfg as Record<string, any>) ?? {},
  setSelectedId: (id) => set({ selectedId: id }),
  setValues: (updater) => set((s) => ({
    values: typeof updater === 'function' ? (updater as any)(s.values) : updater
  })),
  setValue: (key, value) => set((s) => ({ values: { ...s.values, [key]: value } }))
}))
