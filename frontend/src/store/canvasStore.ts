import { create } from 'zustand'
import { CanvasElementData, CanvasHistoryState, DesignVersion, FlowerCount } from '@/types'
import { flowerMaterials } from '@/mock/flowers'

interface CanvasState {
  elements: CanvasElementData[]
  selectedElementId: string | null
  backgroundColor: string
  history: CanvasHistoryState[]
  historyIndex: number
  showRulers: boolean
  showGrid: boolean
  customPrices: Record<string, number>
  
  addElement: (element: CanvasElementData) => void
  updateElement: (id: string, updates: Partial<CanvasElementData>) => void
  removeElement: (id: string) => void
  selectElement: (id: string | null) => void
  setBackgroundColor: (color: string) => void
  undo: () => void
  redo: () => void
  saveHistory: () => void
  toggleRulers: () => void
  toggleGrid: () => void
  clearCanvas: () => void
  setElements: (elements: CanvasElementData[]) => void
  applyTemplate: (elements: CanvasElementData[], backgroundColor: string) => void
  loadVersion: (version: DesignVersion) => void
  setCustomPrice: (materialId: string, price: number) => void
  getFlowerCounts: () => FlowerCount[]
  getTotalCost: () => number
}

const MAX_HISTORY = 50

function sanitizeElementIds(elements: CanvasElementData[]): CanvasElementData[] {
  const seenIds = new Set<string>()
  return elements.map((el) => {
    let id = el.id
    if (!id || seenIds.has(id)) {
      id = `element-${el.materialId || 'item'}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    }
    seenIds.add(id)
    return { ...el, id }
  })
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  elements: [],
  selectedElementId: null,
  backgroundColor: '#FFF5F5',
  history: [{ elements: [], backgroundColor: '#FFF5F5' }],
  historyIndex: 0,
  showRulers: false,
  showGrid: false,
  customPrices: {},

  addElement: (element) => {
    set((state) => {
      const newElements = [...state.elements, element]
      return {
        elements: newElements,
        selectedElementId: element.id,
      }
    })
    get().saveHistory()
  },

  updateElement: (id, updates) => {
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      ),
    }))
    get().saveHistory()
  },

  removeElement: (id) => {
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedElementId: state.selectedElementId === id ? null : state.selectedElementId,
    }))
    get().saveHistory()
  },

  selectElement: (id) => {
    set({ selectedElementId: id })
  },

  setBackgroundColor: (color) => {
    set({ backgroundColor: color })
    get().saveHistory()
  },

  saveHistory: () => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1)
      newHistory.push({
        elements: JSON.parse(JSON.stringify(state.elements)),
        backgroundColor: state.backgroundColor,
      })
      if (newHistory.length > MAX_HISTORY) {
        newHistory.shift()
      }
      return {
        history: newHistory,
        historyIndex: newHistory.length - 1,
      }
    })
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1
        const prevState = state.history[newIndex]
        return {
          historyIndex: newIndex,
          elements: JSON.parse(JSON.stringify(prevState.elements)),
          backgroundColor: prevState.backgroundColor,
        }
      }
      return state
    })
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1
        const nextState = state.history[newIndex]
        return {
          historyIndex: newIndex,
          elements: JSON.parse(JSON.stringify(nextState.elements)),
          backgroundColor: nextState.backgroundColor,
        }
      }
      return state
    })
  },

  toggleRulers: () => {
    set((state) => ({ showRulers: !state.showRulers }))
  },

  toggleGrid: () => {
    set((state) => ({ showGrid: !state.showGrid }))
  },

  clearCanvas: () => {
    set({ elements: [], selectedElementId: null })
    get().saveHistory()
  },

  setElements: (elements) => {
    const sanitized = sanitizeElementIds(JSON.parse(JSON.stringify(elements)))
    set({ elements: sanitized, selectedElementId: null })
    get().saveHistory()
  },

  applyTemplate: (elements, bgColor) => {
    const sanitized = sanitizeElementIds(JSON.parse(JSON.stringify(elements)))
    set({
      elements: sanitized,
      selectedElementId: null,
      backgroundColor: bgColor,
    })
    get().saveHistory()
  },

  loadVersion: (version) => {
    const sanitized = sanitizeElementIds(JSON.parse(JSON.stringify(version.canvasElements)))
    set({
      elements: sanitized,
      backgroundColor: version.backgroundColor,
      selectedElementId: null,
    })
    get().saveHistory()
  },

  setCustomPrice: (materialId, price) => {
    set((state) => ({
      customPrices: {
        ...state.customPrices,
        [materialId]: price,
      },
    }))
  },

  getFlowerCounts: () => {
    const { elements, customPrices } = get()
    const countMap: Record<string, number> = {}
    
    elements.forEach((el) => {
      if (el.materialId) {
        countMap[el.materialId] = (countMap[el.materialId] || 0) + 1
      }
    })

    return Object.entries(countMap).map(([materialId, count]) => {
      const material = flowerMaterials.find((m) => m.id === materialId)
      const unitPrice = customPrices[materialId] || material?.price || 0
      return {
        materialId,
        name: material?.name || '未知',
        count,
        unitPrice,
        totalPrice: count * unitPrice,
      }
    })
  },

  getTotalCost: () => {
    return get().getFlowerCounts().reduce((total, item) => total + item.totalPrice, 0)
  },
}))
