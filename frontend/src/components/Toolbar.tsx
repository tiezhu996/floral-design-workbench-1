import {
  Undo2,
  Redo2,
  Trash2,
  Ruler,
  Grid3X3,
  Eye,
  Download,
  Save,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { useCanvasStore } from '@/store/canvasStore'

interface ToolbarProps {
  onPreview?: () => void
  onExport?: () => void
  onSave?: () => void
}

export function Toolbar({ onPreview, onExport, onSave }: ToolbarProps) {
  const {
    undo,
    redo,
    historyIndex,
    history,
    clearCanvas,
    selectedElementId,
    removeElement,
    toggleRulers,
    toggleGrid,
    showRulers,
    showGrid,
  } = useCanvasStore()

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-white border-b border-gray-200">
      <div className="flex items-center gap-1 pr-3 border-r border-gray-200">
        <button
          onClick={undo}
          disabled={!canUndo}
          className={`p-2 rounded-lg transition-colors ${
            canUndo
              ? 'hover:bg-gray-100 text-gray-700'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          title="撤销 (Ctrl+Z)"
        >
          <Undo2 className="w-5 h-5" />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className={`p-2 rounded-lg transition-colors ${
            canRedo
              ? 'hover:bg-gray-100 text-gray-700'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          title="重做 (Ctrl+Y)"
        >
          <Redo2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-3 border-r border-gray-200">
        <button
          onClick={() => selectedElementId && removeElement(selectedElementId)}
          disabled={!selectedElementId}
          className={`p-2 rounded-lg transition-colors ${
            selectedElementId
              ? 'hover:bg-red-50 text-red-500'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          title="删除 (Delete)"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <button
          onClick={clearCanvas}
          className="p-2 rounded-lg hover:bg-red-50 text-gray-600 hover:text-red-500 transition-colors"
          title="清空画布"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-3 border-r border-gray-200">
        <button
          onClick={toggleRulers}
          className={`p-2 rounded-lg transition-colors ${
            showRulers
              ? 'bg-pink-100 text-pink-600'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
          title="显示/隐藏标尺"
        >
          <Ruler className="w-5 h-5" />
        </button>
        <button
          onClick={toggleGrid}
          className={`p-2 rounded-lg transition-colors ${
            showGrid
              ? 'bg-pink-100 text-pink-600'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
          title="显示/隐藏网格"
        >
          <Grid3X3 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-1 pr-3 border-r border-gray-200">
        <button
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          title="放大"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
        <button
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
          title="缩小"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-1">
        <button
          onClick={onPreview}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">预览</span>
        </button>
        <button
          onClick={onSave}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span className="text-sm font-medium">保存</span>
        </button>
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white transition-colors"
        >
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium">导出</span>
        </button>
      </div>
    </div>
  )
}
