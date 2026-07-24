import { useState, useEffect } from 'react'
import { Settings, Layers, Palette } from 'lucide-react'
import { useCanvasStore } from '@/store/canvasStore'
import { flowerMaterials } from '@/mock/flowers'

const backgroundColors = [
  '#FFFFFF',
  '#FFF5F5',
  '#FDF2F8',
  '#FFF8DC',
  '#F5FFFA',
  '#FAF0E6',
  '#FFF5EE',
  '#F5F5F5',
  '#E6E6FA',
]

export function PropertyPanel() {
  const {
    selectedElementId,
    elements,
    backgroundColor,
    setBackgroundColor,
    updateElement,
    customPrices,
    setCustomPrice,
  } = useCanvasStore()

  const selectedElement = elements.find((el) => el.id === selectedElementId)
  const [localRotation, setLocalRotation] = useState(0)
  const [localOpacity, setLocalOpacity] = useState(1)

  useEffect(() => {
    if (selectedElement) {
      setLocalRotation(selectedElement.rotation)
      setLocalOpacity(selectedElement.opacity)
    }
  }, [selectedElement])

  const handleRotationChange = (value: number) => {
    setLocalRotation(value)
    if (selectedElementId) {
      updateElement(selectedElementId, { rotation: value })
    }
  }

  const handleOpacityChange = (value: number) => {
    setLocalOpacity(value)
    if (selectedElementId) {
      updateElement(selectedElementId, { opacity: value })
    }
  }

  const selectedMaterial = selectedElement?.materialId
    ? flowerMaterials.find((m) => m.id === selectedElement.materialId)
    : null

  const currentPrice = selectedMaterial
    ? customPrices[selectedMaterial.id] ?? selectedMaterial.price
    : 0

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-pink-500" />
          <h3 className="font-semibold text-gray-800">背景设置</h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {backgroundColors.map((color) => (
            <button
              key={color}
              onClick={() => setBackgroundColor(color)}
              className={`aspect-square rounded-lg border-2 transition-all ${
                backgroundColor === color
                  ? 'border-pink-500 scale-105'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {selectedElement ? (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-5 h-5 text-pink-500" />
            <h3 className="font-semibold text-gray-800">元素属性</h3>
          </div>

          {selectedMaterial && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-800 mb-1">
                {selectedMaterial.name}
              </p>
              <p className="text-xs text-gray-500">{selectedMaterial.description}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-gray-500">单价：</span>
                <input
                  type="number"
                  value={currentPrice}
                  onChange={(e) =>
                    setCustomPrice(selectedMaterial.id, Number(e.target.value))
                  }
                  className="w-16 px-2 py-1 text-sm border border-gray-300 rounded"
                  min="0"
                  step="0.5"
                />
                <span className="text-xs text-pink-600">元/支</span>
              </div>
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">
              旋转角度: {Math.round(localRotation)}°
            </label>
            <input
              type="range"
              min="0"
              max="360"
              value={localRotation}
              onChange={(e) => handleRotationChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">
              不透明度: {Math.round(localOpacity * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={localOpacity}
              onChange={(e) => handleOpacityChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
          </div>
        </div>
      ) : (
        <div className="p-4 border-b border-gray-200">
          <p className="text-sm text-gray-400 text-center py-4">
            选择画布上的元素以编辑属性
          </p>
        </div>
      )}

      <div className="p-4 flex-1">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-5 h-5 text-pink-500" />
          <h3 className="font-semibold text-gray-800">图层面板</h3>
        </div>
        <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin">
          {elements.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">
              画布上还没有元素
            </p>
          ) : (
            [...elements]
              .sort((a, b) => b.zIndex - a.zIndex)
              .map((element, index) => {
                const material = element.materialId
                  ? flowerMaterials.find((m) => m.id === element.materialId)
                  : null
                return (
                  <div
                    key={element.id}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                      element.id === selectedElementId
                        ? 'bg-pink-50 border border-pink-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-xs text-gray-400 w-5">
                      {elements.length - index}
                    </span>
                    {material && (
                      <div
                        className="w-6 h-6 flex-shrink-0"
                        dangerouslySetInnerHTML={{
                          __html: material.svgContent,
                        }}
                      />
                    )}
                    <span className="text-sm text-gray-700 truncate flex-1">
                      {material?.name || '元素'}
                    </span>
                  </div>
                )
              })
          )}
        </div>
      </div>
    </div>
  )
}
