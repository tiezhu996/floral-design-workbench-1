import { useState } from 'react'
import { X, Download, FileImage, FileText } from 'lucide-react'
import jsPDF from 'jspdf'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  getCanvasDataUrl: () => string
}

export function ExportModal({ isOpen, onClose, getCanvasDataUrl }: ExportModalProps) {
  const [exporting, setExporting] = useState(false)
  const [exportType, setExportType] = useState<'png' | 'pdf'>('png')

  const handleExport = async () => {
    setExporting(true)
    try {
      const dataUrl = getCanvasDataUrl()
      if (!dataUrl) {
        console.error('无法获取画布数据')
        return
      }

      const img = new Image()
      img.crossOrigin = 'anonymous'

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = reject
        img.src = dataUrl
      })

      const canvasWidth = img.naturalWidth
      const canvasHeight = img.naturalHeight

      if (exportType === 'png') {
        const link = document.createElement('a')
        link.download = `花艺设计-${Date.now()}.png`
        link.href = dataUrl
        link.click()
      } else {
        const orientation = canvasWidth > canvasHeight ? 'landscape' : 'portrait'
        const pdf = new jsPDF({
          orientation,
          unit: 'px',
          format: [canvasWidth, canvasHeight],
        })

        pdf.addImage(dataUrl, 'PNG', 0, 0, canvasWidth, canvasHeight)
        pdf.save(`花艺设计-${Date.now()}.pdf`)
      }

      onClose()
    } catch (error) {
      console.error('导出失败:', error)
    } finally {
      setExporting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[500px]">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Download className="w-6 h-6 text-pink-500" />
            <h2 className="text-xl font-semibold text-gray-800">导出设计</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-gray-600 mb-4">选择导出格式：</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setExportType('png')}
              className={`p-4 rounded-xl border-2 transition-all ${
                exportType === 'png'
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileImage
                className={`w-10 h-10 mx-auto mb-2 ${
                  exportType === 'png' ? 'text-pink-500' : 'text-gray-400'
                }`}
              />
              <p
                className={`text-center font-medium ${
                  exportType === 'png' ? 'text-pink-700' : 'text-gray-700'
                }`}
              >
                PNG 图片
              </p>
              <p className="text-center text-xs text-gray-500 mt-1">高质量图像格式</p>
            </button>

            <button
              onClick={() => setExportType('pdf')}
              className={`p-4 rounded-xl border-2 transition-all ${
                exportType === 'pdf'
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <FileText
                className={`w-10 h-10 mx-auto mb-2 ${
                  exportType === 'pdf' ? 'text-pink-500' : 'text-gray-400'
                }`}
              />
              <p
                className={`text-center font-medium ${
                  exportType === 'pdf' ? 'text-pink-700' : 'text-gray-700'
                }`}
              >
                PDF 文件
              </p>
              <p className="text-center text-xs text-gray-500 mt-1">适合打印和分享</p>
            </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              取消
            </button>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="flex-1 py-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center gap-2"
            >
              {exporting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  导出中...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  确认导出
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
