"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Move,
  Type,
  Square,
  ImageIcon,
  Trash2,
  Copy,
  Save,
  Eye,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Plus,
  Minus,
  RotateCcw,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { TemplateStyle, DocumentType } from "@/lib/types"

interface TemplateElement {
  id: string
  type: "text" | "box" | "image" | "table"
  x: number
  y: number
  width: number
  height: number
  content: string
  style: {
    fontSize: number
    fontFamily: string
    fontWeight: string
    fontStyle: string
    textDecoration: string
    color: string
    backgroundColor: string
    textAlign: string
    borderColor: string
    borderWidth: number
    borderRadius: number
    padding: number
  }
}

interface AdvancedTemplateEditorProps {
  templateType: DocumentType
  initialStyle: TemplateStyle
  onSave: (html: string, style: TemplateStyle) => void
}

export function AdvancedTemplateEditor({ templateType, initialStyle, onSave }: AdvancedTemplateEditorProps) {
  const { toast } = useToast()
  const canvasRef = useRef<HTMLDivElement>(null)
  const [elements, setElements] = useState<TemplateElement[]>([])
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [canvasZoom, setCanvasZoom] = useState(100)
  const [showPreview, setShowPreview] = useState(false)

  const addElement = (type: TemplateElement["type"]) => {
    const newElement: TemplateElement = {
      id: `element-${Date.now()}`,
      type,
      x: 50,
      y: 50,
      width: type === "text" ? 300 : type === "box" ? 200 : type === "table" ? 400 : 150,
      height: type === "text" ? 40 : type === "box" ? 100 : type === "table" ? 200 : 100,
      content:
        type === "text"
          ? "Texto aquí"
          : type === "table"
            ? "Columna 1|Columna 2\nDato 1|Dato 2"
            : type === "image"
              ? "imagen.png"
              : "",
      style: {
        fontSize: 14,
        fontFamily: "Arial",
        fontWeight: "normal",
        fontStyle: "normal",
        textDecoration: "none",
        color: "#000000",
        backgroundColor: type === "box" ? "#f0f0f0" : "transparent",
        textAlign: "left",
        borderColor: "#000000",
        borderWidth: type === "box" || type === "table" ? 1 : 0,
        borderRadius: 0,
        padding: 8,
      },
    }
    setElements([...elements, newElement])
    setSelectedElement(newElement.id)
  }

  const updateElement = (id: string, updates: Partial<TemplateElement>) => {
    setElements(elements.map((el) => (el.id === id ? { ...el, ...updates } : el)))
  }

  const updateElementStyle = (id: string, styleUpdates: Partial<TemplateElement["style"]>) => {
    setElements(elements.map((el) => (el.id === id ? { ...el, style: { ...el.style, ...styleUpdates } } : el)))
  }

  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id))
    if (selectedElement === id) {
      setSelectedElement(null)
    }
  }

  const duplicateElement = (id: string) => {
    const element = elements.find((el) => el.id === id)
    if (element) {
      const newElement = {
        ...element,
        id: `element-${Date.now()}`,
        x: element.x + 20,
        y: element.y + 20,
      }
      setElements([...elements, newElement])
    }
  }

  const handleMouseDown = (e: React.MouseEvent, elementId: string, isResize = false) => {
    e.stopPropagation()
    setSelectedElement(elementId)
    if (isResize) {
      setIsResizing(true)
    } else {
      setIsDragging(true)
    }
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!selectedElement || (!isDragging && !isResizing)) return

    const element = elements.find((el) => el.id === selectedElement)
    if (!element) return

    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y

    if (isDragging) {
      updateElement(selectedElement, {
        x: element.x + deltaX,
        y: element.y + deltaY,
      })
    } else if (isResizing) {
      updateElement(selectedElement, {
        width: Math.max(50, element.width + deltaX),
        height: Math.max(30, element.height + deltaY),
      })
    }

    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setIsResizing(false)
  }

  const generateHTML = (): string => {
    const sortedElements = [...elements].sort((a, b) => a.y - b.y)

    let html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: ${initialStyle.fontFamily}; 
            background: white;
            padding: 40px;
          }
          .page {
            width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            background: white;
            position: relative;
          }
          @media print {
            body { padding: 0; }
            .page { margin: 0; }
          }
        </style>
      </head>
      <body>
        <div class="page">
    `

    sortedElements.forEach((element) => {
      const style = `
        position: absolute;
        left: ${element.x}px;
        top: ${element.y}px;
        width: ${element.width}px;
        height: ${element.height}px;
        font-size: ${element.style.fontSize}px;
        font-family: ${element.style.fontFamily};
        font-weight: ${element.style.fontWeight};
        font-style: ${element.style.fontStyle};
        text-decoration: ${element.style.textDecoration};
        color: ${element.style.color};
        background-color: ${element.style.backgroundColor};
        text-align: ${element.style.textAlign};
        border: ${element.style.borderWidth}px solid ${element.style.borderColor};
        border-radius: ${element.style.borderRadius}px;
        padding: ${element.style.padding}px;
      `

      if (element.type === "text") {
        html += `<div style="${style}">${element.content}</div>\n`
      } else if (element.type === "box") {
        html += `<div style="${style}">${element.content}</div>\n`
      } else if (element.type === "table") {
        const rows = element.content.split("\n")
        html += `<table style="${style} border-collapse: collapse; width: 100%;">`
        rows.forEach((row, idx) => {
          const cells = row.split("|")
          html += `<tr>`
          cells.forEach((cell) => {
            const tag = idx === 0 ? "th" : "td"
            html += `<${tag} style="border: 1px solid ${element.style.borderColor}; padding: 8px; text-align: ${element.style.textAlign};">${cell}</${tag}>`
          })
          html += `</tr>`
        })
        html += `</table>\n`
      } else if (element.type === "image") {
        html += `<img src="${element.content}" style="${style} object-fit: contain;" />\n`
      }
    })

    html += `
        </div>
      </body>
      </html>
    `

    return html
  }

  const handleSave = () => {
    const html = generateHTML()
    onSave(html, initialStyle)
    toast({
      title: "Plantilla guardada",
      description: "Los cambios se han guardado exitosamente",
    })
  }

  const selectedEl = elements.find((el) => el.id === selectedElement)

  return (
    <div className="grid lg:grid-cols-[300px_1fr_300px] gap-4 h-[calc(100vh-200px)]">
      {/* Panel izquierdo - Herramientas */}
      <Card className="p-4 space-y-4">
        <div className="space-y-2">
          <h3 className="font-semibold">Agregar Elementos</h3>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => addElement("text")}>
              <Type className="w-4 h-4 mr-1" />
              Texto
            </Button>
            <Button variant="outline" size="sm" onClick={() => addElement("box")}>
              <Square className="w-4 h-4 mr-1" />
              Caja
            </Button>
            <Button variant="outline" size="sm" onClick={() => addElement("image")}>
              <ImageIcon className="w-4 h-4 mr-1" />
              Imagen
            </Button>
            <Button variant="outline" size="sm" onClick={() => addElement("table")}>
              <Square className="w-4 h-4 mr-1" />
              Tabla
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Zoom</h3>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => setCanvasZoom(Math.max(50, canvasZoom - 10))}>
              <Minus className="w-4 h-4" />
            </Button>
            <span className="text-sm flex-1 text-center">{canvasZoom}%</span>
            <Button size="sm" variant="outline" onClick={() => setCanvasZoom(Math.min(200, canvasZoom + 10))}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Acciones</h3>
          <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={() => setCanvasZoom(100)}>
            <RotateCcw className="w-4 h-4 mr-1" />
            Resetear Zoom
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-transparent"
            onClick={() => setShowPreview(!showPreview)}
          >
            <Eye className="w-4 h-4 mr-1" />
            {showPreview ? "Ocultar" : "Vista Previa"}
          </Button>
          <Button className="w-full" onClick={handleSave}>
            <Save className="w-4 h-4 mr-1" />
            Guardar Plantilla
          </Button>
        </div>
      </Card>

      {/* Canvas central */}
      <Card className="relative overflow-hidden bg-slate-50">
        <ScrollArea className="h-full">
          <div
            ref={canvasRef}
            className="relative bg-white shadow-lg mx-auto my-8"
            style={{
              width: `${210 * (canvasZoom / 100)}mm`,
              minHeight: `${297 * (canvasZoom / 100)}mm`,
              transform: `scale(${canvasZoom / 100})`,
              transformOrigin: "top center",
            }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {elements.map((element) => (
              <div
                key={element.id}
                className={`absolute cursor-move ${selectedElement === element.id ? "ring-2 ring-blue-500" : ""}`}
                style={{
                  left: element.x,
                  top: element.y,
                  width: element.width,
                  height: element.height,
                  fontSize: element.style.fontSize,
                  fontFamily: element.style.fontFamily,
                  fontWeight: element.style.fontWeight,
                  fontStyle: element.style.fontStyle,
                  textDecoration: element.style.textDecoration,
                  color: element.style.color,
                  backgroundColor: element.style.backgroundColor,
                  textAlign: element.style.textAlign as any,
                  border: `${element.style.borderWidth}px solid ${element.style.borderColor}`,
                  borderRadius: element.style.borderRadius,
                  padding: element.style.padding,
                }}
                onMouseDown={(e) => handleMouseDown(e, element.id)}
              >
                {element.type === "text" || element.type === "box" ? (
                  element.content
                ) : element.type === "table" ? (
                  <table className="w-full border-collapse">
                    {element.content.split("\n").map((row, idx) => (
                      <tr key={idx}>
                        {row.split("|").map((cell, cellIdx) =>
                          idx === 0 ? (
                            <th key={cellIdx} className="border p-1 text-left">
                              {cell}
                            </th>
                          ) : (
                            <td key={cellIdx} className="border p-1">
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </table>
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs">
                    {element.content || "imagen"}
                  </div>
                )}

                {selectedElement === element.id && (
                  <div
                    className="absolute bottom-0 right-0 w-4 h-4 bg-blue-500 cursor-nwse-resize"
                    onMouseDown={(e) => handleMouseDown(e, element.id, true)}
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Panel derecho - Propiedades */}
      <Card className="p-4">
        <ScrollArea className="h-full">
          {selectedEl ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Propiedades</h3>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => duplicateElement(selectedEl.id)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => deleteElement(selectedEl.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Posición X</Label>
                  <Input
                    type="number"
                    value={selectedEl.x}
                    onChange={(e) => updateElement(selectedEl.id, { x: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Posición Y</Label>
                  <Input
                    type="number"
                    value={selectedEl.y}
                    onChange={(e) => updateElement(selectedEl.id, { y: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Ancho</Label>
                  <Input
                    type="number"
                    value={selectedEl.width}
                    onChange={(e) => updateElement(selectedEl.id, { width: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Alto</Label>
                  <Input
                    type="number"
                    value={selectedEl.height}
                    onChange={(e) => updateElement(selectedEl.id, { height: Number(e.target.value) })}
                  />
                </div>

                <div>
                  <Label>Contenido</Label>
                  {selectedEl.type === "table" ? (
                    <Textarea
                      value={selectedEl.content}
                      onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                      placeholder="Col1|Col2&#10;Dato1|Dato2"
                      rows={4}
                    />
                  ) : (
                    <Input
                      value={selectedEl.content}
                      onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                    />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label>Tamaño Fuente</Label>
                    <Input
                      type="number"
                      value={selectedEl.style.fontSize}
                      onChange={(e) => updateElementStyle(selectedEl.id, { fontSize: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label>Color</Label>
                    <Input
                      type="color"
                      value={selectedEl.style.color}
                      onChange={(e) => updateElementStyle(selectedEl.id, { color: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label>Fuente</Label>
                  <Select
                    value={selectedEl.style.fontFamily}
                    onValueChange={(value) => updateElementStyle(selectedEl.id, { fontFamily: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Arial">Arial</SelectItem>
                      <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                      <SelectItem value="Courier New">Courier New</SelectItem>
                      <SelectItem value="Georgia">Georgia</SelectItem>
                      <SelectItem value="Verdana">Verdana</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={selectedEl.style.fontWeight === "bold" ? "default" : "outline"}
                    onClick={() =>
                      updateElementStyle(selectedEl.id, {
                        fontWeight: selectedEl.style.fontWeight === "bold" ? "normal" : "bold",
                      })
                    }
                  >
                    <Bold className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedEl.style.fontStyle === "italic" ? "default" : "outline"}
                    onClick={() =>
                      updateElementStyle(selectedEl.id, {
                        fontStyle: selectedEl.style.fontStyle === "italic" ? "normal" : "italic",
                      })
                    }
                  >
                    <Italic className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedEl.style.textDecoration === "underline" ? "default" : "outline"}
                    onClick={() =>
                      updateElementStyle(selectedEl.id, {
                        textDecoration: selectedEl.style.textDecoration === "underline" ? "none" : "underline",
                      })
                    }
                  >
                    <Underline className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={selectedEl.style.textAlign === "left" ? "default" : "outline"}
                    onClick={() => updateElementStyle(selectedEl.id, { textAlign: "left" })}
                  >
                    <AlignLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedEl.style.textAlign === "center" ? "default" : "outline"}
                    onClick={() => updateElementStyle(selectedEl.id, { textAlign: "center" })}
                  >
                    <AlignCenter className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant={selectedEl.style.textAlign === "right" ? "default" : "outline"}
                    onClick={() => updateElementStyle(selectedEl.id, { textAlign: "right" })}
                  >
                    <AlignRight className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label>Fondo</Label>
                    <Input
                      type="color"
                      value={selectedEl.style.backgroundColor}
                      onChange={(e) => updateElementStyle(selectedEl.id, { backgroundColor: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Borde</Label>
                    <Input
                      type="color"
                      value={selectedEl.style.borderColor}
                      onChange={(e) => updateElementStyle(selectedEl.id, { borderColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <Label>Grosor Borde</Label>
                    <Input
                      type="number"
                      value={selectedEl.style.borderWidth}
                      onChange={(e) => updateElementStyle(selectedEl.id, { borderWidth: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label>Radio</Label>
                    <Input
                      type="number"
                      value={selectedEl.style.borderRadius}
                      onChange={(e) => updateElementStyle(selectedEl.id, { borderRadius: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <Label>Padding</Label>
                    <Input
                      type="number"
                      value={selectedEl.style.padding}
                      onChange={(e) => updateElementStyle(selectedEl.id, { padding: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <Move className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Selecciona un elemento para editar sus propiedades</p>
            </div>
          )}
        </ScrollArea>
      </Card>

      {/* Modal de vista previa */}
      {showPreview && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowPreview(false)}
        >
          <Card className="w-[90vw] h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Vista Previa</h3>
              <Button variant="ghost" onClick={() => setShowPreview(false)}>
                Cerrar
              </Button>
            </div>
            <ScrollArea className="h-[calc(90vh-100px)]">
              <div dangerouslySetInnerHTML={{ __html: generateHTML() }} />
            </ScrollArea>
          </Card>
        </div>
      )}
    </div>
  )
}
