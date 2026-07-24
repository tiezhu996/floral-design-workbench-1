import { useState, useRef, useEffect, useCallback } from 'react'
import { Flower2, Palette, LayoutTemplate, History, ChevronLeft, ChevronRight } from 'lucide-react'
import { fabric } from 'fabric'
import { CanvasEditor } from '@/components/CanvasEditor'
import { MaterialLibrary } from '@/components/MaterialLibrary'
import { ColorSchemePanel } from '@/components/ColorSchemePanel'
import { TemplateLibrary } from '@/components/TemplateLibrary'
import { PropertyPanel } from '@/components/PropertyPanel'
import { CostPanel } from '@/components/CostPanel'
import { Toolbar } from '@/components/Toolbar'
import { VersionPanel } from '@/components/VersionPanel'
import { ExportModal } from '@/components/ExportModal'
import { PreviewModal } from '@/components/PreviewModal'
import { useCanvasStore } from '@/store/canvasStore'
import { useVersionStore } from '@/store/versionStore'

type LeftPanelType = 'materials' | 'colors' | 'templates'

export function Editor() {
  const [leftPanel, setLeftPanel] = useState<LeftPanelType>('materials')
  const [showVersions, setShowVersions] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false)
  
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  const { undo, redo, setBackgroundColor, backgroundColor } = useCanvasStore()
  const { initDB } = useVersionStore()

  const handleCanvasReady = useCallback((canvas: fabric.Canvas) => {
    fabricCanvasRef.current = canvas
  }, [])

  useEffect(() => {
    initDB()
  }, [initDB])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault()
        if (e.shiftKey) {
          redo()
        } else {
          undo()
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        setShowVersions(true)
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault()
        setShowExport(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo])

  const getCanvasDataUrl = useCallback(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return ''
    return canvas.toDataURL({
      format: 'png',
      multiplier: 2,
    })
  }, [])

  const generateThumbnail = useCallback(() => {
    return getCanvasDataUrl()
  }, [getCanvasDataUrl])

  const leftPanelContent = () => {
    switch (leftPanel) {
      case 'materials':
        return <MaterialLibrary />
      case 'colors':
        return (
          <div className="h-full overflow-y-auto">
            <ColorSchemePanel />
          </div>
        )
      case 'templates':
        return <TemplateLibrary />
      default:
        return null
    }
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
            <Flower2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">花艺设计工作台</h1>
            <p className="text-xs text-gray-500">可视化花艺设计方案编辑器</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowVersions(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <History className="w-5 h-5" />
            <span className="text-sm">版本历史</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex">
          <div className="w-12 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-2">
            <button
              onClick={() => setLeftPanel('materials')}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                leftPanel === 'materials'
                  ? 'bg-pink-100 text-pink-600'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
              title="花材素材库"
            >
              <Flower2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLeftPanel('colors')}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                leftPanel === 'colors'
                  ? 'bg-pink-100 text-pink-600'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
              title="配色方案"
            >
              <Palette className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLeftPanel('templates')}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                leftPanel === 'templates'
                  ? 'bg-pink-100 text-pink-600'
                  : 'text-gray-500 hover:bg-gray-100'
              }`}
              title="设计模板"
            >
              <LayoutTemplate className="w-5 h-5" />
            </button>
          </div>

          <div
            className={`relative transition-all duration-300 ${
              leftPanelCollapsed ? 'w-0' : 'w-72'
            }`}
          >
            <div
              className={`h-full overflow-hidden ${
                leftPanelCollapsed ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {leftPanelContent()}
            </div>
            <button
              onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
              className="absolute top-1/2 -right-3 transform -translate-y-1/2 w-6 h-12 bg-white border border-gray-200 rounded-r-lg flex items-center justify-center text-gray-400 hover:text-gray-600 shadow-sm"
            >
              {leftPanelCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          <Toolbar
            onPreview={() => setShowPreview(true)}
            onExport={() => setShowExport(true)}
            onSave={() => setShowVersions(true)}
          />

          <div className="flex-1 overflow-hidden bg-gray-100" ref={canvasContainerRef}>
            <CanvasEditor onCanvasReady={handleCanvasReady} />
          </div>

          <CostPanel />
        </div>

        <div className="w-80 flex-shrink-0">
          <PropertyPanel />
        </div>
      </div>

      <VersionPanel
        isOpen={showVersions}
        onClose={() => setShowVersions(false)}
        generateThumbnail={generateThumbnail}
      />

      <ExportModal
        isOpen={showExport}
        onClose={() => setShowExport(false)}
        getCanvasDataUrl={getCanvasDataUrl}
      />

      <PreviewModal
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        canvasContainerRef={canvasContainerRef}
        currentBackground={backgroundColor}
        onBackgroundChange={setBackgroundColor}
      />
    </div>
  )
}
