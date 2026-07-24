import { useEffect, useRef } from 'react'
import { fabric } from 'fabric'
import { useCanvasStore } from '@/store/canvasStore'
import { flowerMaterials } from '@/mock/flowers'

interface CanvasEditorProps {
  onCanvasReady?: (canvas: fabric.Canvas) => void
}

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 600

export function CanvasEditor({ onCanvasReady }: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  const renderTokenRef = useRef(0)
  const isProgrammaticRef = useRef(false)
  const syncingFromFabricRef = useRef(false)
  const selectedElementIdRef = useRef<string | null>(null)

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

  selectedElementIdRef.current = selectedElementId

  useEffect(() => {
    if (!canvasRef.current || fabricCanvasRef.current) return

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
      backgroundColor,
      preserveObjectStacking: true,
    })

    fabricCanvasRef.current = canvas
    onCanvasReady?.(canvas)

    canvas.on('object:modified', () => {
      if (isProgrammaticRef.current) return
      const activeObject = canvas.getActiveObject()
      if (activeObject) {
        const elementId = (activeObject as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          syncingFromFabricRef.current = true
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
      if (isProgrammaticRef.current) return
      const selected = e.selected?.[0]
      if (selected) {
        const elementId = (selected as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          selectElement(elementId)
        }
      }
    })

    canvas.on('selection:updated', (e) => {
      if (isProgrammaticRef.current) return
      const selected = e.selected?.[0]
      if (selected) {
        const elementId = (selected as fabric.Object & { elementId?: string }).elementId
        if (elementId) {
          selectElement(elementId)
        }
      }
    })

    canvas.on('selection:cleared', () => {
      if (isProgrammaticRef.current) return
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
    if (syncingFromFabricRef.current) {
      syncingFromFabricRef.current = false
      return
    }

    const canvas = fabricCanvasRef.current
    if (!canvas) return

    const myToken = ++renderTokenRef.current

    const renderElements = async () => {
      isProgrammaticRef.current = true
      canvas.clear()
      canvas.backgroundColor = backgroundColor
      isProgrammaticRef.current = false

      for (const element of elements) {
        if (myToken !== renderTokenRef.current) return

        if (element.type === 'flower' && element.materialId) {
          const material = flowerMaterials.find((m) => m.id === element.materialId)
          if (!material) continue

          const svgData = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(material.svgContent)}`

          try {
            await new Promise<void>((resolve) => {
              fabric.loadSVGFromURL(svgData, (objects, options) => {
                if (myToken !== renderTokenRef.current) {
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

                isProgrammaticRef.current = true
                canvas.add(group)
                isProgrammaticRef.current = false
                resolve()
              })
            })
          } catch {
            // ignore SVG load errors for individual elements
          }
        }
      }

      if (myToken !== renderTokenRef.current) return

      isProgrammaticRef.current = true
      if (selectedElementIdRef.current) {
        const target = canvas.getObjects().find(
          (obj) =>
            (obj as fabric.Object & { elementId?: string }).elementId ===
            selectedElementIdRef.current
        )
        if (target) {
          canvas.setActiveObject(target)
        } else {
          canvas.discardActiveObject()
        }
      } else {
        canvas.discardActiveObject()
      }
      isProgrammaticRef.current = false

      canvas.renderAll()
    }

    renderElements()
  }, [elements, backgroundColor])

  useEffect(() => {
    const canvas = fabricCanvasRef.current
    if (!canvas) return
    if (isProgrammaticRef.current) return
    if (syncingFromFabricRef.current) return

    const target = canvas
      .getObjects()
      .find(
        (obj) =>
          (obj as fabric.Object & { elementId?: string }).elementId === selectedElementId
      )

    isProgrammaticRef.current = true
    if (target) {
      canvas.setActiveObject(target)
    } else {
      canvas.discardActiveObject()
    }
    canvas.renderAll()
    isProgrammaticRef.current = false
  }, [selectedElementId])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const target = document.activeElement
        if (
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            (target as HTMLElement).isContentEditable)
        ) {
          return
        }
        if (selectedElementIdRef.current) {
          removeElement(selectedElementIdRef.current)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [removeElement])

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
