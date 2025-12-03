"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, MoveUp, MoveDown, Save, Eye, Type, Table, FileText, ImageIcon } from "lucide-react"
import { generateId, templateStorage } from "@/lib/document-storage"
import { defaultTemplateStyle } from "@/lib/types"
import type { DocumentTemplate } from "@/lib/types"

interface Section {
  id: string
  type: "header" | "text" | "table" | "field" | "spacer" | "image"
  content: Record<string, any>
}

interface VisualTemplateBuilderProps {
  onSave: () => void
}

export function VisualTemplateBuilder({ onSave }: VisualTemplateBuilderProps) {
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [sections, setSections] = useState<Section[]>([])
  const [showPreview, setShowPreview] = useState(false)

  const addSection = (type: Section["type"]) => {
    const newSection: Section = {
      id: generateId(),
      type,
      content: getDefaultContent(type),
    }
    setSections([...sections, newSection])
  }

  const getDefaultContent = (type: Section["type"]): Record<string, any> => {
    switch (type) {
      case "header":
        return { text: "Título del Documento", align: "center", size: "large" }
      case "text":
        return { text: "Texto descriptivo aquí...", align: "left" }
      case "field":
        return { label: "Campo", variable: "nombreCliente" }
      case "table":
        return {
          rows: [
            { label: "Nombre", variable: "nombreCliente" },
            { label: "Cédula", variable: "cedula" },
          ],
        }
      case "spacer":
        return { height: "20px" }
      case "image":
        return { url: "", alt: "Logo", width: "200px" }
      default:
        return {}
    }
  }

  const updateSection = (id: string, content: Record<string, any>) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, content } : s)))
  }

  const deleteSection = (id: string) => {
    setSections(sections.filter((s) => s.id !== id))
  }

  const moveSection = (id: string, direction: "up" | "down") => {
    const index = sections.findIndex((s) => s.id === id)
    if (index === -1) return

    const newSections = [...sections]
    if (direction === "up" && index > 0) {
      ;[newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]]
    } else if (direction === "down" && index < sections.length - 1) {
      ;[newSections[index], newSections[index + 1]] = [newSections[index + 1], newSections[index]]
    }
    setSections(newSections)
  }

  const generateHTML = (): string => {
    let html = '<div style="padding: 30px; font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">\n'

    sections.forEach((section) => {
      switch (section.type) {
        case "header":
          html += `  <h${section.content.size === "large" ? "1" : section.content.size === "medium" ? "2" : "3"} style="text-align: ${section.content.align}; color: #2563eb; margin: 20px 0;">${section.content.text}</h${section.content.size === "large" ? "1" : section.content.size === "medium" ? "2" : "3"}>\n`
          break
        case "text":
          html += `  <p style="text-align: ${section.content.align}; margin: 10px 0; line-height: 1.6;">${section.content.text}</p>\n`
          break
        case "field":
          html += `  <div style="margin: 15px 0;">
    <span style="font-weight: bold; color: #334155;">${section.content.label}:</span>
    <span style="margin-left: 10px;">{{${section.content.variable}}}</span>
  </div>\n`
          break
        case "table":
          html += `  <table style="width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #e2e8f0;">
    <tbody>\n`
          section.content.rows.forEach((row: any, index: number) => {
            const bgColor = index % 2 === 0 ? "#ffffff" : "#f8fafc"
            html += `      <tr style="background: ${bgColor};">
        <td style="padding: 12px; font-weight: bold; border: 1px solid #e2e8f0; width: 200px;">${row.label}</td>
        <td style="padding: 12px; border: 1px solid #e2e8f0;">{{${row.variable}}}</td>
      </tr>\n`
          })
          html += `    </tbody>
  </table>\n`
          break
        case "spacer":
          html += `  <div style="height: ${section.content.height};"></div>\n`
          break
        case "image":
          if (section.content.url) {
            html += `  <div style="text-align: center; margin: 20px 0;">
    <img src="${section.content.url}" alt="${section.content.alt}" style="max-width: ${section.content.width}; height: auto;" />
  </div>\n`
          }
          break
      }
    })

    html += "</div>"
    return html
  }

  const handleSave = () => {
    if (!templateName.trim()) {
      alert("Por favor ingresa un nombre para la plantilla")
      return
    }

    if (sections.length === 0) {
      alert("Agrega al menos una sección a la plantilla")
      return
    }

    const htmlContent = generateHTML()

    const newTemplate: DocumentTemplate = {
      id: generateId(),
      type: "custom",
      name: templateName,
      description: templateDescription || "Plantilla personalizada creada visualmente",
      style: { ...defaultTemplateStyle },
      content: htmlContent,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCustom: true,
    }

    templateStorage.save(newTemplate)

    // Limpiar formulario
    setTemplateName("")
    setTemplateDescription("")
    setSections([])

    onSave()
  }

  const variables = [
    { value: "numero", label: "Número" },
    { value: "fecha", label: "Fecha" },
    { value: "nombreCliente", label: "Nombre Cliente" },
    { value: "cedula", label: "Cédula" },
    { value: "direccion", label: "Dirección" },
    { value: "telefono", label: "Teléfono" },
    { value: "marcaVehiculo", label: "Marca Vehículo" },
    { value: "modeloVehiculo", label: "Modelo Vehículo" },
    { value: "colorVehiculo", label: "Color Vehículo" },
    { value: "anoVehiculo", label: "Año Vehículo" },
    { value: "costoVehiculo", label: "Costo Vehículo" },
    { value: "gastosVehiculo", label: "Gastos Vehículo" },
    { value: "ventaPesos", label: "Venta Pesos" },
    { value: "ventaDolares", label: "Venta Dólares" },
    { value: "beneficio", label: "Beneficio" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Constructor Visual de Plantillas</CardTitle>
          <CardDescription>Crea plantillas personalizadas sin escribir código</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nombre de la Plantilla</Label>
              <Input
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="Ej: Factura Personalizada"
              />
            </div>
            <div className="space-y-2">
              <Label>Descripción</Label>
              <Input
                value={templateDescription}
                onChange={(e) => setTemplateDescription(e.target.value)}
                placeholder="Descripción breve"
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">Agregar Secciones</h3>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => addSection("header")}>
                <Type className="w-4 h-4 mr-2" />
                Título
              </Button>
              <Button size="sm" variant="outline" onClick={() => addSection("text")}>
                <FileText className="w-4 h-4 mr-2" />
                Texto
              </Button>
              <Button size="sm" variant="outline" onClick={() => addSection("field")}>
                <Plus className="w-4 h-4 mr-2" />
                Campo
              </Button>
              <Button size="sm" variant="outline" onClick={() => addSection("table")}>
                <Table className="w-4 h-4 mr-2" />
                Tabla
              </Button>
              <Button size="sm" variant="outline" onClick={() => addSection("spacer")}>
                Espacio
              </Button>
              <Button size="sm" variant="outline" onClick={() => addSection("image")}>
                <ImageIcon className="w-4 h-4 mr-2" />
                Imagen
              </Button>
            </div>
          </div>

          {sections.length > 0 && (
            <div className="space-y-3 border-t pt-4">
              <h3 className="font-semibold">Secciones de la Plantilla</h3>
              {sections.map((section, index) => (
                <Card key={section.id} className="border-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 space-y-3">
                        <SectionEditor section={section} variables={variables} onChange={updateSection} />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => moveSection(section.id, "up")}
                          disabled={index === 0}
                        >
                          <MoveUp className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => moveSection(section.id, "down")}
                          disabled={index === sections.length - 1}
                        >
                          <MoveDown className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => deleteSection(section.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="flex gap-3 border-t pt-4">
            <Button onClick={() => setShowPreview(!showPreview)} variant="outline" className="flex-1">
              <Eye className="w-4 h-4 mr-2" />
              {showPreview ? "Ocultar" : "Ver"} Vista Previa
            </Button>
            <Button onClick={handleSave} className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              Guardar Plantilla
            </Button>
          </div>
        </CardContent>
      </Card>

      {showPreview && sections.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Vista Previa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-6 bg-white" dangerouslySetInnerHTML={{ __html: generateHTML() }} />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function SectionEditor({
  section,
  variables,
  onChange,
}: {
  section: Section
  variables: Array<{ value: string; label: string }>
  onChange: (id: string, content: Record<string, any>) => void
}) {
  const updateContent = (key: string, value: any) => {
    onChange(section.id, { ...section.content, [key]: value })
  }

  switch (section.type) {
    case "header":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Texto del Título</Label>
            <Input
              value={section.content.text}
              onChange={(e) => updateContent("text", e.target.value)}
              placeholder="Título del documento"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <Label>Tamaño</Label>
              <Select value={section.content.size} onValueChange={(v) => updateContent("size", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="large">Grande</SelectItem>
                  <SelectItem value="medium">Mediano</SelectItem>
                  <SelectItem value="small">Pequeño</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Alineación</Label>
              <Select value={section.content.align} onValueChange={(v) => updateContent("align", v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Izquierda</SelectItem>
                  <SelectItem value="center">Centro</SelectItem>
                  <SelectItem value="right">Derecha</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )

    case "text":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Contenido del Texto</Label>
            <Textarea
              value={section.content.text}
              onChange={(e) => updateContent("text", e.target.value)}
              placeholder="Escribe el texto aquí..."
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label>Alineación</Label>
            <Select value={section.content.align} onValueChange={(v) => updateContent("align", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Izquierda</SelectItem>
                <SelectItem value="center">Centro</SelectItem>
                <SelectItem value="right">Derecha</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )

    case "field":
      return (
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label>Etiqueta</Label>
            <Input
              value={section.content.label}
              onChange={(e) => updateContent("label", e.target.value)}
              placeholder="Ej: Nombre"
            />
          </div>
          <div className="space-y-2">
            <Label>Variable</Label>
            <Select value={section.content.variable} onValueChange={(v) => updateContent("variable", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {variables.map((v) => (
                  <SelectItem key={v.value} value={v.value}>
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )

    case "table":
      return (
        <div className="space-y-3">
          <Label>Filas de la Tabla</Label>
          {section.content.rows.map((row: any, index: number) => (
            <div key={index} className="flex gap-2 items-end">
              <div className="flex-1 space-y-2">
                <Input
                  value={row.label}
                  onChange={(e) => {
                    const newRows = [...section.content.rows]
                    newRows[index].label = e.target.value
                    updateContent("rows", newRows)
                  }}
                  placeholder="Etiqueta"
                />
              </div>
              <div className="flex-1 space-y-2">
                <Select
                  value={row.variable}
                  onValueChange={(v) => {
                    const newRows = [...section.content.rows]
                    newRows[index].variable = v
                    updateContent("rows", newRows)
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {variables.map((v) => (
                      <SelectItem key={v.value} value={v.value}>
                        {v.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  const newRows = section.content.rows.filter((_: any, i: number) => i !== index)
                  updateContent("rows", newRows)
                }}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const newRows = [...section.content.rows, { label: "Nueva Fila", variable: "nombreCliente" }]
              updateContent("rows", newRows)
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Agregar Fila
          </Button>
        </div>
      )

    case "spacer":
      return (
        <div className="space-y-2">
          <Label>Altura del Espacio</Label>
          <Input
            value={section.content.height}
            onChange={(e) => updateContent("height", e.target.value)}
            placeholder="Ej: 20px, 2rem"
          />
        </div>
      )

    case "image":
      return (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label>URL de la Imagen</Label>
            <Input
              value={section.content.url}
              onChange={(e) => updateContent("url", e.target.value)}
              placeholder="https://ejemplo.com/imagen.png"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <Label>Texto Alternativo</Label>
              <Input
                value={section.content.alt}
                onChange={(e) => updateContent("alt", e.target.value)}
                placeholder="Descripción"
              />
            </div>
            <div className="space-y-2">
              <Label>Ancho</Label>
              <Input
                value={section.content.width}
                onChange={(e) => updateContent("width", e.target.value)}
                placeholder="200px"
              />
            </div>
          </div>
        </div>
      )

    default:
      return null
  }
}
