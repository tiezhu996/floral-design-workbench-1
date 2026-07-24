import { useEffect, useRef, useCallback } from 'react'
import { fabric } from 'fabric'
import { useCanvasStore } from '@/store/canvasStore'
import { flowerMaterials } from '@/mock/flowers'
import { CanvasElementData } from '@/types'

interface CanvasEditorProps {
  onCanvasReady?: (canvas: fabric.Canvas) => void
}

export function CanvasEditor({ onCanvasReady }: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  // 渲染令牌：每次重渲染自增，异步 SVG 回调据此判断自己是否已过期，
  // 避免旧快照的元素被写回到已经重新渲染过的画布上。
  const renderTokenRef = useRef(0)
  const {
    elements,
    selectedElementId,
    backgroundColor,
    showRulers,
    showGrid,
    updateElement,
    removeElement,
    selectElement,
  } = useCanvasStore()

  const createFabricObject = useCallback(
    (element: CanvasElementData): fabric.Object | null => {
      if (element.type === 'flower' && element.materialId) {
        const material = flowerMaterials.find((m) => m.id === element.materialId)
        if (!material) return null

        const svgData = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(material.svgContent)}`
        return new Promise<fabric.Object>((resolve) => {
          fabric.loadSVGFromURL(svgData, (objects) => {
            const group = fabric.util.groupSVGElements(objects)
            group.set({
              left: element.x,
              top: element.y,
              scaleX: element.scaleX,
              scaleY: element.scaleY,
              angle: element.rotation,
              opacity: element.opacity,
              selectable: true,
            })
            resolve(group)
          })
        }) as unknown as fabric.Object
      }
      return null
    },
    []
  )

  useEffect(() => {
    if (!canvasRef.current || fabricCanvasRef.current) return

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: backgroundColor,
      preserveObjectStacking: true,
    })

    fabricCanvasRef.current = canvas
    onCanvasReady?.(canvas)

    canvas.on('object:modified', () => {
      const activeObject = canvas.getActiveObject()
      if (activeObject) {
        const elementId = (activeObject as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          updateElement(elementId, {
            x: activeObject.left || 0,
            y: activeObject.top || 0,
            scaleX: activeObject.scaleX || 1,
            scaleY: activeObject.scaleY || 1,
            rotation: activeObject.angle || 0,
            opacity: activeObject.opacity ?? 1,
          })
        }
      }
    })

    canvas.on('selection:created', (e) => {
      const selected = e.selected?.[0]
      if (selected) {
        const elementId = (selected as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          selectElement(elementId)
        }
      }
    })

    canvas.on('selection:updated', (e) => {
      const selected = e.selected?.[0]
      if (selected) {
        const elementId = (selected as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          selectElement(elementId)
        }
      }
    })

    canvas.on('selection:cleared', () => {
      selectElement(null)
    })

    return () => {
      canvas.dispose()
      fabricCanvasRef.current = null
    }
  }, [backgroundColor, onCanvasReady, updateElement, selectElement])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return

    canvas.setBackgroundColor(backgroundColor, () => {
      canvas.renderAll()
    })
  }, [backgroundColor])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return

    // 本次渲染的令牌；后续任何异步回调若发现令牌已变更，说明有更新的
    // 渲染开始了，必须放弃写入，防止旧快照元素被重新加回画布。
    renderTokenRef.current += 1
    const myToken = renderTokenRef.current

    const renderElements = async () => {
      canvas.clear()
      canvas.backgroundColor = backgroundColor

      for (const element of elements) {
        if (element.type === 'flower' && element.materialId) {
          const material = flowerMaterials.find((m) => m.id === element.materialId)
          if (!material) continue

          const svgData = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(material.svgContent)}`
          
          await new Promise<void>((resolve) => {
            fabric.loadSVGFromURL(svgData, (objects, options) => {
              // 回调返回时若已过期，直接丢弃，不写回画布。
              if (renderTokenRef.current !== myToken) {
                resolve()
                return
              }
              const group = fabric.util.groupSVGElements(objects, options)
              group.set({
                left: element.x,
                top: element.y,
                scaleX: element.scaleX,
                scaleY: element.scaleY,
                angle: element.rotation,
                opacity: element.opacity,
                selectable: true,
              })
              ;(group as fabric.Object & { elementId: string }).elementId = element.id
              canvas.add(group)
              
              if (element.id === selectedElementId) {
                canvas.setActiveObject(group)
              }
              resolve()
            })
          })

          // 每次 await 之后再次确认令牌，过期则立即停止后续循环。
          if (renderTokenRef.current !== myToken) return
        }
      }

      if (renderTokenRef.current !== myToken) return
      canvas.renderAll()
    }

    renderElements()
  }, [elements, backgroundColor, selectedElementId])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedElementId) {
          removeElement(selectedElementId)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedElementId, removeElement])

  return (
    <div className="relative w-full h-full overflow-hidden">
      {showRulers && (
        <>
          <div className="absolute top-0 left-0 right-0 h-6 bg-gray-100 border-b border-gray-300 z-10 flex items-end px-2">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 text-[10px] text-gray-500 border-l border-gray-300 pl-1"
                style={{ width: '20px' }}
              >
                {i * 2}
              </div>
            ))}
          </div>
          <div className="absolute top-6 bottom-0 left-0 w-6 bg-gray-100 border-r border-gray-300 z-10 flex flex-col items-end py-2">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="flex-grow text-[10px] text-gray-500 border-t border-gray-300 pr-1"
                style={{ height: '20px' }}
              >
                {i * 2}
              </div>
            ))}
          </div>
        </>
      )}
      
      <div
        className={`absolute inset-0 ${showRulers ? 'top-6 left-6' : ''}`}
        style={{
          backgroundImage: showGrid
            ? 'linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)'
            : 'none',
          backgroundSize: '20px 20px',
        }}
      >
        <canvas ref={canvasRef} className="mx-auto mt-4 rounded-lg shadow-lg" />
      </div>
    </div>
  )
}
