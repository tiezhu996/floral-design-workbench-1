import { useState } from 'react'
import { Search, Flower2, Leaf, Circle, Sparkles } from 'lucide-react'
import { flowerMaterials, flowerCategories, colorFilters } from '@/mock/flowers'
import { FlowerCategory, FlowerMaterial } from '@/types'
import { useCanvasStore } from '@/store/canvasStore'
import { CanvasElementData } from '@/types'

interface MaterialLibraryProps {
  onMaterialSelect?: (material: FlowerMaterial) => void
}

export function MaterialLibrary({ onMaterialSelect }: MaterialLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedColor, setSelectedColor] = useState('all')
  const addElement = useCanvasStore((state) => state.addElement)
  const elements = useCanvasStore((state) => state.elements)

  const filteredMaterials = flowerMaterials.filter((material) => {
    const matchesSearch =
      material.name.includes(searchTerm) ||
      material.nameEn.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === 'all' || material.category === selectedCategory
    const matchesColor =
      selectedColor === 'all' ||
      material.colorName.toLowerCase().includes(selectedColor)

    return matchesSearch && matchesCategory && matchesColor
  })

  const handleMaterialClick = (material: FlowerMaterial) => {
    onMaterialSelect?.(material)

    const uniqueId = `element-${material.id}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 9)}`
    const nextZIndex = elements.reduce(
      (max, el) => Math.max(max, el.zIndex || 0),
      0
    ) + 1

    const newElement: CanvasElementData = {
      id: uniqueId,
      type: 'flower',
      materialId: material.id,
      x: 200 + Math.random() * 100,
      y: 150 + Math.random() * 100,
      width: 80,
      height: 80,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      zIndex: nextZIndex,
    }

    addElement(newElement)
  }

  const getCategoryIcon = (category: FlowerCategory) => {
    switch (category) {
      case 'flower':
        return <Flower2 className="w-4 h-4" />
      case 'leaf':
        return <Leaf className="w-4 h-4" />
      case 'filler':
        return <Circle className="w-4 h-4" />
      case 'berry':
        return <Sparkles className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">花材素材库</h2>
        
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索花材..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {flowerCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {colorFilters.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                selectedColor === color.id
                  ? 'border-pink-500 scale-110'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.color === 'transparent' ? '#f3f4f6' : color.color }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <div className="grid grid-cols-2 gap-3">
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              onClick={() => handleMaterialClick(material)}
              className="group cursor-pointer rounded-xl border border-gray-200 overflow-hidden hover:border-pink-400 hover:shadow-md transition-all"
            >
              <div
                className="aspect-square bg-gray-50 flex items-center justify-center p-3"
                dangerouslySetInnerHTML={{ __html: material.svgContent }}
              />
              <div className="p-2">
                <h3 className="text-sm font-medium text-gray-800 truncate">
                  {material.name}
                </h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">{material.nameEn}</span>
                  <span className="text-xs font-semibold text-pink-600">
                    ¥{material.price}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {material.category !== 'flower' && getCategoryIcon(material.category)}
                  <span
                    className="w-3 h-3 rounded-full border border-gray-200"
                    style={{ backgroundColor: material.color }}
                  />
                  <span className="text-xs text-gray-400">{material.colorName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <Flower2 className="w-12 h-12 mb-2 opacity-50" />
            <p className="text-sm">没有找到匹配的花材</p>
          </div>
        )}
      </div>
    </div>
  )
}
