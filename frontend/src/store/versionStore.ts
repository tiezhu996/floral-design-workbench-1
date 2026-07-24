import { create } from 'zustand'
import { openDB, IDBPDatabase } from 'idb'
import { DesignVersion, CanvasElementData } from '@/types'
import { useCanvasStore } from '@/store/canvasStore'

interface VersionState {
  versions: DesignVersion[]
  loading: boolean
  db: IDBPDatabase | null
  initDB: () => Promise<void>
  loadVersions: () => Promise<void>
  loadVersion: (version: DesignVersion) => void
  saveVersion: (
    name: string,
    thumbnail: string,
    elements: CanvasElementData[],
    backgroundColor: string,
    totalCost: number,
  ) => Promise<void>
  updateVersion: (id: string, updates: Partial<DesignVersion>) => Promise<void>
  deleteVersion: (id: string) => Promise<void>
  renameVersion: (id: string, name: string) => Promise<void>
}

const DB_NAME = 'flower-design-db'
const STORE_NAME = 'versions'

const safeTimestamp = (value: string | undefined | null): number => {
  if (!value) return 0
  const t = new Date(value).getTime()
  return Number.isNaN(t) ? 0 : t
}

const versionSortTime = (v: DesignVersion): number =>
  safeTimestamp(v.updatedAt) || safeTimestamp(v.createdAt)

export const useVersionStore = create<VersionState>((set, get) => ({
  versions: [],
  loading: false,
  db: null,

  initDB: async () => {
    const db = await openDB(DB_NAME, 1, {
      upgrade(database) {
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          database.createObjectStore(STORE_NAME, { keyPath: 'id' })
        }
      },
    })
    set({ db })
    await get().loadVersions()
  },

  loadVersions: async () => {
    const { db } = get()
    if (!db) return

    set({ loading: true })
    try {
      const versions = await db.getAll(STORE_NAME)
      const sortedVersions = versions.sort(
        (a: DesignVersion, b: DesignVersion) => {
          const diff = versionSortTime(b) - versionSortTime(a)
          if (diff !== 0) return diff
          return a.id < b.id ? 1 : a.id > b.id ? -1 : 0
        }
      )
      set({ versions: sortedVersions, loading: false })
    } catch (error) {
      console.error('加载版本失败:', error)
      set({ loading: false })
    }
  },

  saveVersion: async (name, thumbnail, elements, backgroundColor, totalCost) => {
    const { db } = get()
    if (!db) return

    const now = new Date().toISOString()
    const version: DesignVersion = {
      id: `version-${Date.now()}`,
      name,
      thumbnail,
      createdAt: now,
      updatedAt: now,
      canvasElements: JSON.parse(JSON.stringify(elements)),
      backgroundColor,
      totalCost,
    }

    try {
      await db.put(STORE_NAME, version)
      await get().loadVersions()
    } catch (error) {
      console.error('保存版本失败:', error)
    }
  },

  loadVersion: (version) => {
    useCanvasStore.getState().loadVersion(version)
  },

  updateVersion: async (id, updates) => {
    const { db, versions } = get()
    if (!db) return

    const version = versions.find((v) => v.id === id)
    if (!version) return

    const updatedVersion: DesignVersion = {
      ...version,
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    try {
      await db.put(STORE_NAME, updatedVersion)
      await get().loadVersions()
    } catch (error) {
      console.error('更新版本失败:', error)
    }
  },

  deleteVersion: async (id) => {
    const { db } = get()
    if (!db) return

    try {
      await db.delete(STORE_NAME, id)
      await get().loadVersions()
    } catch (error) {
      console.error('删除版本失败:', error)
    }
  },

  renameVersion: async (id, name) => {
    await get().updateVersion(id, { name })
  },
}))
