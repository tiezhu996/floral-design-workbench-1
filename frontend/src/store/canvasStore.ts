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
  applyDesign: (elements: CanvasElementData[], backgroundColor: string) => void
  loadVersion: (version: DesignVersion) => void
  setCustomPrice: (materialId: string, price: number) => void
  getFlowerCounts: () => FlowerCount[]
  getTotalCost: () => number
}

const MAX_HISTORY = 50

// 生成唯一的元素实例 ID。
const generateElementId = (materialId?: string) =>
  `element-${materialId ?? 'shape'}-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`

// 兼容旧版本数据：为缺失或重复的元素 ID 重新分配唯一实例 ID，
// 避免同款花材实例因共享 ID 而在编辑/删除时联动。
const ensureUniqueElementIds = (
  elements: CanvasElementData[]
): CanvasElementData[] => {
  const seen = new Set<string>()
  return elements.map((el) => {
    if (!el.id || seen.has(el.id)) {
      const newId = generateElementId(el.materialId)
      seen.add(newId)
      return { ...el, id: newId }
    }
    seen.add(el.id)
    return el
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
    set({ elements: ensureUniqueElementIds(elements), selectedElementId: null })
    get().saveHistory()
  },

  applyDesign: (elements, backgroundColor) => {
    set({
      elements: ensureUniqueElementIds(
        JSON.parse(JSON.stringify(elements))
      ),
      backgroundColor,
      selectedElementId: null,
    })
    get().saveHistory()
  },

  loadVersion: (version) => {
    set({
      elements: ensureUniqueElementIds(
        JSON.parse(JSON.stringify(version.canvasElements))
      ),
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
