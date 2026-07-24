import { useState } from 'react'
import { X, Palette } from 'lucide-react'

interface PreviewModalProps {
  isOpen: boolean
  onClose: () => void
  canvasContainerRef: React.RefObject<HTMLDivElement>
  currentBackground: string
  onBackgroundChange: (color: string) => void
}

const previewBackgrounds = [
  { id: 'white', name: '纯白', color: '#FFFFFF' },
  { id: 'pink', name: '粉色', color: '#FFF5F5' },
  { id: 'cream', name: '米白', color: '#FAF0E6' },
  { id: 'black', name: '黑色', color: '#1A1A1A' },
  { id: 'blue', name: '淡蓝', color: '#F0F8FF' },
  { id: 'green', name: '淡绿', color: '#F5FFFA' },
]

export function PreviewModal({
  isOpen,
  onClose,
  canvasContainerRef,
  currentBackground,
  onBackgroundChange,
}: PreviewModalProps) {
  const [selectedBg, setSelectedBg] = useState(currentBackground)

  if (!isOpen) return null

  const handleBgChange = (color: string) => {
    setSelectedBg(color)
    onBackgroundChange(color)
  }

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <Palette className="w-5 h-5 text-white" />
          <div className="flex items-center gap-2">
            {previewBackgrounds.map((bg) => (
              <button
                key={bg.id}
                onClick={() => handleBgChange(bg.color)}
                className={`w-10 h-10 rounded-lg border-2 transition-all ${
                  selectedBg === bg.color
                    ? 'border-white scale-110'
                    : 'border-transparent hover:border-white/50'
                }`}
                style={{ backgroundColor: bg.color }}
                title={bg.name}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-center p-8"
        style={{ backgroundColor: selectedBg }}
      >
        {canvasContainerRef.current && (
          <div
            className="max-w-full max-h-full"
            dangerouslySetInnerHTML={{
              __html: canvasContainerRef.current.innerHTML,
            }}
          />
        )}
      </div>
    </div>
  )
}
