"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Save, Eye, Code, FileText } from "lucide-react"
import type { DocumentTemplate } from "@/lib/types"
import { defaultTemplateStyle } from "@/lib/types"
import { generateId, templateStorage } from "@/lib/document-storage"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CustomTemplateEditorProps {
  onSave: () => void
}

export function CustomTemplateEditor({ onSave }: CustomTemplateEditorProps) {
  const [templateName, setTemplateName] = useState("")
  const [templateDescription, setTemplateDescription] = useState("")
  const [htmlContent, setHtmlContent] = useState(getExampleTemplate())
  const [previewHtml, setPreviewHtml] = useState("")
  const [showPreview, setShowPreview] = useState(false)

  const handleSave = () => {
    if (!templateName.trim()) {
      alert("Por favor ingresa un nombre para la plantilla")
      return
    }

    if (!htmlContent.trim()) {
      alert("Por favor ingresa el contenido HTML de la plantilla")
      return
    }

    const newTemplate: DocumentTemplate = {
      id: generateId(),
      type: "custom",
      name: templateName,
      description: templateDescription || "Plantilla personalizada",
      style: { ...defaultTemplateStyle },
      content: htmlContent,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCustom: true,
    }

    templateStorage.save(newTemplate)
    alert("Plantilla guardada exitosamente!")

    // Limpiar formulario
    setTemplateName("")
    setTemplateDescription("")
    setHtmlContent(getExampleTemplate())

    onSave()
  }

  const handlePreview = () => {
    setPreviewHtml(htmlContent)
    setShowPreview(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Crear Plantilla Personalizada
          </CardTitle>
          <CardDescription>
            Crea tus propias plantillas con HTML personalizado. Usa las variables disponibles para insertar datos
            dinámicos.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="templateName">Nombre de la Plantilla</Label>
            <Input
              id="templateName"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="Ej: Factura Personalizada"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="templateDescription">Descripción</Label>
            <Input
              id="templateDescription"
              value={templateDescription}
              onChange={(e) => setTemplateDescription(e.target.value)}
              placeholder="Breve descripción de la plantilla"
            />
          </div>

          <Tabs defaultValue="editor" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="editor">
                <Code className="w-4 h-4 mr-2" />
                Editor HTML
              </TabsTrigger>
              <TabsTrigger value="variables">
                <FileText className="w-4 h-4 mr-2" />
                Variables
              </TabsTrigger>
            </TabsList>

            <TabsContent value="editor" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="htmlContent">Contenido HTML</Label>
                <Textarea
                  id="htmlContent"
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  placeholder="Escribe tu HTML aquí..."
                  className="font-mono text-sm min-h-[400px]"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handlePreview} variant="outline" className="flex-1 bg-transparent">
                  <Eye className="w-4 h-4 mr-2" />
                  Vista Previa
                </Button>
                <Button onClick={handleSave} className="flex-1">
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Plantilla
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="variables" className="space-y-4">
              <Alert>
                <AlertDescription>
                  <div className="space-y-2">
                    <h4 className="font-semibold mb-2">Variables Disponibles:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm font-mono">
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{numero}}"}</code> - Número de documento
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{fecha}}"}</code> - Fecha
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{nombreCliente}}"}</code> - Nombre del cliente
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{cedula}}"}</code> - Cédula
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{direccion}}"}</code> - Dirección
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{telefono}}"}</code> - Teléfono
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{marcaVehiculo}}"}</code> - Marca vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{modeloVehiculo}}"}</code> - Modelo vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{colorVehiculo}}"}</code> - Color vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{anoVehiculo}}"}</code> - Año vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{costoVehiculo}}"}</code> - Costo vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{gastosVehiculo}}"}</code> - Gastos vehículo
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{ventaPesos}}"}</code> - Venta en pesos
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{ventaDolares}}"}</code> - Venta en dólares
                      </div>
                      <div>
                        <code className="text-xs bg-muted p-1 rounded">{"{{beneficio}}"}</code> - Beneficio
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">
                      Usa estas variables en tu HTML y serán reemplazadas con los datos reales al generar el documento.
                    </p>
                  </div>
                </AlertDescription>
              </Alert>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {showPreview && (
        <Card>
          <CardHeader>
            <CardTitle>Vista Previa</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setShowPreview(false)}>
              Cerrar
            </Button>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg p-4 bg-white min-h-[400px]">
              <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Plantilla de ejemplo
function getExampleTemplate(): string {
  return `<div style="padding: 20px; font-family: Arial, sans-serif;">
  <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2563eb; padding-bottom: 20px;">
    <h1 style="color: #2563eb; margin: 0;">DOCUMENTO PERSONALIZADO</h1>
    <p style="color: #64748b; margin: 5px 0;">Número: {{numero}}</p>
    <p style="color: #64748b; margin: 5px 0;">Fecha: {{fecha}}</p>
  </div>

  <div style="margin-bottom: 30px;">
    <h2 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Información del Cliente</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; font-weight: bold; width: 150px;">Nombre:</td>
        <td style="padding: 8px;">{{nombreCliente}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Cédula:</td>
        <td style="padding: 8px;">{{cedula}}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold;">Dirección:</td>
        <td style="padding: 8px;">{{direccion}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Teléfono:</td>
        <td style="padding: 8px;">{{telefono}}</td>
      </tr>
    </table>
  </div>

  <div style="margin-bottom: 30px;">
    <h2 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Detalles del Vehículo</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; font-weight: bold; width: 150px;">Marca:</td>
        <td style="padding: 8px;">{{marcaVehiculo}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Modelo:</td>
        <td style="padding: 8px;">{{modeloVehiculo}}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold;">Color:</td>
        <td style="padding: 8px;">{{colorVehiculo}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Año:</td>
        <td style="padding: 8px;">{{anoVehiculo}}</td>
      </tr>
    </table>
  </div>

  <div style="margin-bottom: 30px;">
    <h2 style="color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Información Financiera</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px; font-weight: bold; width: 150px;">Costo:</td>
        <td style="padding: 8px;">RD$ {{costoVehiculo}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Gastos:</td>
        <td style="padding: 8px;">RD$ {{gastosVehiculo}}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold;">Venta (Pesos):</td>
        <td style="padding: 8px;">RD$ {{ventaPesos}}</td>
      </tr>
      <tr style="background: #f8fafc;">
        <td style="padding: 8px; font-weight: bold;">Venta (Dólares):</td>
        <td style="padding: 8px;">USD$ {{ventaDolares}}</td>
      </tr>
      <tr>
        <td style="padding: 8px; font-weight: bold; color: #16a34a;">Beneficio:</td>
        <td style="padding: 8px; font-weight: bold; color: #16a34a;">RD$ {{beneficio}}</td>
      </tr>
    </table>
  </div>

  <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #64748b; font-size: 12px;">
    <p>Este es un documento generado automáticamente por el Sistema de Gestión de Documentos Vehiculares</p>
  </div>
</div>`
}
