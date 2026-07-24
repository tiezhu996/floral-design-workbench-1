import { useEffect, useRef } from 'react'
import { fabric } from 'fabric'
import { useCanvasStore } from '@/store/canvasStore'
import { flowerMaterials } from '@/mock/flowers'

interface CanvasEditorProps {
  onCanvasReady?: (canvas: fabric.Canvas) => void
}

export function CanvasEditor({ onCanvasReady }: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  const renderTokenRef = useRef(0)
  const isRenderingRef = useRef(false)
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

  const bgRef = useRef(backgroundColor)
  bgRef.current = backgroundColor
  const selectedIdRef = useRef(selectedElementId)
  selectedIdRef.current = selectedElementId

  useEffect(() => {
    if (!canvasRef.current || fabricCanvasRef.current) return

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: bgRef.current,
      preserveObjectStacking: true,
    })

    fabricCanvasRef.current = canvas
    onCanvasReady?.(canvas)

    const handleSelection = (e: fabric.IEvent) => {
      if (isRenderingRef.current) return
      const selected = e.selected?.[0]
      if (selected) {
        const elementId = (selected as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          selectElement(elementId)
        }
      }
    }

    canvas.on('object:modified', () => {
      if (isRenderingRef.current) return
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

    canvas.on('selection:created', handleSelection)
    canvas.on('selection:updated', handleSelection)

    canvas.on('selection:cleared', () => {
      if (isRenderingRef.current) return
      selectElement(null)
    })

    return () => {
      canvas.dispose()
      fabricCanvasRef.current = null
    }
  }, [onCanvasReady, updateElement, selectElement])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return

    isRenderingRef.current = true
    canvas.setBackgroundColor(backgroundColor, () => {
      canvas.renderAll()
    })
    isRenderingRef.current = false
  }, [backgroundColor])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return

    const token = ++renderTokenRef.current

    const renderElements = async () => {
      isRenderingRef.current = true
      canvas.clear()
      canvas.discardActiveObject()
      canvas.backgroundColor = bgRef.current

      for (const element of elements) {
        if (token !== renderTokenRef.current) return

        if (element.type === 'flower' && element.materialId) {
          const material = flowerMaterials.find((m) => m.id === element.materialId)
          if (!material) continue

          const svgData = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(material.svgContent)}`

          await new Promise<void>((resolve) => {
            fabric.loadSVGFromURL(svgData, (objects, options) => {
              if (token !== renderTokenRef.current) {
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

              if (element.id === selectedIdRef.current) {
                canvas.setActiveObject(group)
              }
              resolve()
            })
          })
        }
      }

      if (token === renderTokenRef.current) {
        canvas.renderAll()
      }
      isRenderingRef.current = false
    }

    renderElements()
  }, [elements])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return
    if (isRenderingRef.current) return

    if (!selectedElementId) {
      canvas.discardActiveObject()
      canvas.renderAll()
      return
    }

    const target = canvas.getObjects().find(
      (obj) => (obj as fabric.Object & { elementId?: string }).elementId === selectedElementId
    )
    if (target && target !== canvas.getActiveObject()) {
      canvas.setActiveObject(target)
      canvas.renderAll()
    }
  }, [selectedElementId, elements])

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
