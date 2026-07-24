import { useState } from 'react'
import {
  History,
  Trash2,
  Edit3,
  Check,
  X,
  Clock,
  FolderOpen,
  Plus,
} from 'lucide-react'
import { useVersionStore } from '@/store/versionStore'
import { useCanvasStore } from '@/store/canvasStore'

interface VersionPanelProps {
  isOpen: boolean
  onClose: () => void
  generateThumbnail: () => string
}

export function VersionPanel({ isOpen, onClose, generateThumbnail }: VersionPanelProps) {
  const { versions, loading, loadVersion, deleteVersion, renameVersion, saveVersion } =
    useVersionStore()
  const { elements, backgroundColor, getTotalCost } = useCanvasStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [newVersionName, setNewVersionName] = useState('')
  const [showNewVersion, setShowNewVersion] = useState(false)

  const handleSave = async () => {
    if (!newVersionName.trim()) return
    const thumbnail = generateThumbnail()
    await saveVersion(
      newVersionName.trim(),
      thumbnail,
      elements,
      backgroundColor,
      getTotalCost()
    )
    setNewVersionName('')
    setShowNewVersion(false)
  }

  const handleLoad = (version: typeof versions[0]) => {
    loadVersion(version)
    onClose()
  }

  const startRename = (version: typeof versions[0]) => {
    setEditingId(version.id)
    setEditName(version.name)
  }

  const confirmRename = async (id: string) => {
    if (editName.trim()) {
      await renameVersion(id, editName.trim())
    }
    setEditingId(null)
    setEditName('')
  }

  const cancelRename = () => {
    setEditingId(null)
    setEditName('')
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[800px] max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <History className="w-6 h-6 text-pink-500" />
            <h2 className="text-xl font-semibold text-gray-800">设计版本管理</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 border-b border-gray-200">
          {showNewVersion ? (
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={newVersionName}
                onChange={(e) => setNewVersionName(e.target.value)}
                placeholder="输入版本名称..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                autoFocus
              />
              <button
                onClick={handleSave}
                disabled={!newVersionName.trim()}
                className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                保存
              </button>
              <button
                onClick={() => setShowNewVersion(false)}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                取消
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowNewVersion(true)}
              className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              保存当前设计为新版本
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : versions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <FolderOpen className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">还没有保存的设计版本</p>
              <p className="text-sm mt-1">点击上方按钮保存您的第一个设计</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {versions.map((version) => (
                <div
                  key={version.id}
                  className="border border-gray-200 rounded-xl overflow-hidden hover:border-pink-300 transition-colors"
                >
                  <div
                    className="aspect-[4/3] relative"
                    style={{ backgroundColor: version.backgroundColor }}
                  >
                    <img
                      src={version.thumbnail}
                      alt={version.name}
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded-full">
                      ¥{version.totalCost}
                    </div>
                  </div>
                  <div className="p-3">
                    {editingId === version.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                          autoFocus
                        />
                        <button
                          onClick={() => confirmRename(version.id)}
                          className="p-1 text-green-500 hover:bg-green-50 rounded"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={cancelRename}
                          className="p-1 text-gray-400 hover:bg-gray-100 rounded"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-800 truncate">
                          {version.name}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => startRename(version)}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            title="重命名"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteVersion(version.id)}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                            title="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      {formatDate(version.updatedAt)}
                    </div>
                    <button
                      onClick={() => handleLoad(version)}
                      className="w-full mt-2 py-1.5 text-sm bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100 transition-colors"
                    >
                      加载此版本
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
