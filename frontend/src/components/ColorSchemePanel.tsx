import { useState } from 'react'
import { Palette, Sparkles } from 'lucide-react'
import { baseColors, generateColorSchemes } from '@/mock/colorSchemes'
import { ColorScheme } from '@/types'

interface ColorSchemePanelProps {
  onColorSchemeSelect?: (scheme: ColorScheme) => void
}

export function ColorSchemePanel({ onColorSchemeSelect }: ColorSchemePanelProps) {
  const [selectedBaseColor, setSelectedBaseColor] = useState(baseColors[0])
  const [colorSchemes, setColorSchemes] = useState<ColorScheme[]>(
    generateColorSchemes(baseColors[0].color)
  )

  const handleBaseColorChange = (color: typeof baseColors[0]) => {
    setSelectedBaseColor(color)
    setColorSchemes(generateColorSchemes(color.color))
  }

  const getSchemeTypeLabel = (type: ColorScheme['type']) => {
    switch (type) {
      case 'complementary':
        return '色轮对面的颜色，对比强烈'
      case 'analogous':
        return '相邻的颜色，和谐统一'
      case 'triadic':
        return '三角形位置的颜色，平衡活泼'
      case 'monochromatic':
        return '同色系深浅变化，简洁优雅'
    }
  }

  return (
    <div className="p-4 border-b border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <Palette className="w-5 h-5 text-pink-500" />
        <h3 className="font-semibold text-gray-800">配色方案生成器</h3>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-2">选择主色调：</p>
        <div className="flex flex-wrap gap-2">
          {baseColors.map((color) => (
            <button
              key={color.id}
              onClick={() => handleBaseColorChange(color)}
              className={`group relative flex flex-col items-center ${
                selectedBaseColor.id === color.id ? 'scale-110' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg border-2 transition-all ${
                  selectedBaseColor.id === color.id
                    ? 'border-pink-500 shadow-md'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.color }}
              />
              <span
                className={`mt-1 text-[10px] ${
                  selectedBaseColor.id === color.id
                    ? 'text-pink-600 font-medium'
                    : 'text-gray-500'
                }`}
              >
                {color.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {colorSchemes.map((scheme) => (
          <div
            key={scheme.id}
            onClick={() => onColorSchemeSelect?.(scheme)}
            className="p-3 rounded-lg border border-gray-200 hover:border-pink-300 hover:bg-pink-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-pink-500" />
                <span className="text-sm font-medium text-gray-800">
                  {scheme.name}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-2">
              {getSchemeTypeLabel(scheme.type)}
            </p>
            <div className="flex gap-1">
              {scheme.colors.map((color, idx) => (
                <div
                  key={idx}
                  className="flex-1 h-8 rounded first:rounded-l-lg last:rounded-r-lg"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
