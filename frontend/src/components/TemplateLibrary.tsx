import { useState } from 'react'
import { LayoutTemplate, Sparkles } from 'lucide-react'
import { designTemplates, templateCategories } from '@/mock/templates'
import { DesignTemplate } from '@/types'
import { useCanvasStore } from '@/store/canvasStore'

interface TemplateLibraryProps {
  onTemplateSelect?: (template: DesignTemplate) => void
}

export function TemplateLibrary({ onTemplateSelect }: TemplateLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const applyDesign = useCanvasStore((state) => state.applyDesign)

  const filteredTemplates = designTemplates.filter(
    (template) =>
      selectedCategory === 'all' || template.category === selectedCategory
  )

  const handleTemplateClick = (template: DesignTemplate) => {
    onTemplateSelect?.(template)
    // 为每个元素分配唯一实例 ID，避免重复套用模板时实例间联动。
    const elements = template.canvasElements.map((el) => ({
      ...el,
      id: `element-${el.materialId ?? 'shape'}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,
    }))
    // 元素与背景一次性写入，只产生一个撤销步骤。
    applyDesign(elements, template.defaultBackground)
  }

  const getCategoryLabel = (category: DesignTemplate['category']) => {
    switch (category) {
      case 'bouquet':
        return '花束'
      case 'basket':
        return '花篮'
      case 'box':
        return '花盒'
      case 'table':
        return '桌花'
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <LayoutTemplate className="w-5 h-5 text-pink-500" />
          <h3 className="font-semibold text-gray-800">设计模板</h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {templateCategories.map((category) => (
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
      </div>

      <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
        <div className="grid grid-cols-1 gap-3">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => handleTemplateClick(template)}
              className="group cursor-pointer rounded-xl border border-gray-200 overflow-hidden hover:border-pink-400 hover:shadow-md transition-all"
            >
              <div
                className="aspect-[4/3] bg-gray-50 flex items-center justify-center p-4"
                style={{ backgroundColor: template.defaultBackground }}
              >
                <div
                  className="w-40 h-30"
                  dangerouslySetInnerHTML={{ __html: template.thumbnail }}
                />
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-800">
                    {template.name}
                  </h4>
                  <span className="text-[10px] px-2 py-0.5 bg-pink-100 text-pink-600 rounded-full">
                    {getCategoryLabel(template.category)}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">
                  {template.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-3 h-3" />
                  <span>点击套用模板</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
