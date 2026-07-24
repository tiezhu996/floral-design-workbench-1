import { Calculator, Coins, Plus, Minus, Edit3, Check, X } from 'lucide-react'
import { useState } from 'react'
import { useCanvasStore } from '@/store/canvasStore'

export function CostPanel() {
  const { getFlowerCounts, getTotalCost, customPrices, setCustomPrice } =
    useCanvasStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState(0)

  const flowerCounts = getFlowerCounts()
  const totalCost = getTotalCost()

  const startEditing = (materialId: string, currentPrice: number) => {
    setEditingId(materialId)
    setEditValue(currentPrice)
  }

  const saveEdit = (materialId: string) => {
    setCustomPrice(materialId, editValue)
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
  }

  return (
    <div className="bg-white border-t border-gray-200 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-pink-500" />
            <span className="text-sm font-medium text-gray-700">成本估算</span>
          </div>

          <div className="flex items-center gap-4">
            {flowerCounts.map((item) => (
              <div
                key={item.materialId}
                className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg"
              >
                <span className="text-sm text-gray-600">{item.name}</span>
                <span className="text-sm font-medium text-gray-800">
                  x{item.count}
                </span>
                <div className="flex items-center gap-1">
                  {editingId === item.materialId ? (
                    <>
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(Number(e.target.value))}
                        className="w-12 px-1 py-0.5 text-xs border border-gray-300 rounded"
                        min="0"
                        step="0.5"
                        autoFocus
                      />
                      <button
                        onClick={() => saveEdit(item.materialId)}
                        className="p-0.5 text-green-500 hover:bg-green-50 rounded"
                      >
                        <Check className="w-3 h-3" />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="p-0.5 text-gray-400 hover:bg-gray-100 rounded"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => startEditing(item.materialId, item.unitPrice)}
                      className="flex items-center gap-0.5 text-xs text-pink-500 hover:text-pink-600"
                    >
                      <span>¥{item.unitPrice}</span>
                      <Edit3 className="w-3 h-3" />
                    </button>
                  )}
                </div>
                <span className="text-xs text-gray-400">=</span>
                <span className="text-sm font-semibold text-pink-600">
                  ¥{item.totalPrice}
                </span>
              </div>
            ))}
          </div>

          {flowerCounts.length === 0 && (
            <span className="text-sm text-gray-400">添加花材后显示成本估算</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Coins className="w-5 h-5 text-amber-500" />
          <span className="text-sm text-gray-600">总成本：</span>
          <span className="text-2xl font-bold text-pink-600">¥{totalCost}</span>
        </div>
      </div>
    </div>
  )
}
