"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TemplateSelector } from "./template-selector"
import { TemplateStyleEditor } from "./template-style-editor"
import { VehicleDataForm } from "./vehicle-data-form"
import { DocumentPreview } from "./document-preview"
import { DocumentHistory } from "./document-history"
import { AdvancedTemplateEditor } from "./advanced-template-editor"
import { BackupManager } from "./backup-manager"
import type { DocumentType, VehicleData, TemplateStyle, GeneratedDocument } from "@/lib/types"
import { defaultTemplateStyle } from "@/lib/types"
import { generateId, documentStorage, initializeDefaultTemplates, templateStorage } from "@/lib/document-storage"
import { generateDocumentHTML } from "@/lib/document-templates"
import { downloadHTML } from "@/lib/pdf-generator"
import { FileText, Settings, History, Save, Plus, Database } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Card } from "@/components/ui/card"

export function DocumentGeneratorMain() {
  const { toast } = useToast()
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null)
  const [style, setStyle] = useState<TemplateStyle>(defaultTemplateStyle)
  const [vehicleData, setVehicleData] = useState<VehicleData>({
    numero: "",
    fecha: new Date().toISOString().split("T")[0],
    nombreCliente: "",
    cedula: "",
    direccion: "",
    telefono: "",
    marcaVehiculo: "",
    modeloVehiculo: "",
    colorVehiculo: "",
    anoVehiculo: "",
    costoVehiculo: 0,
    gastosVehiculo: 0,
    ventaPesos: 0,
    ventaDolares: 0,
    beneficio: 0,
  })
  const [previewHTML, setPreviewHTML] = useState<string>("")
  const [viewingDoc, setViewingDoc] = useState<GeneratedDocument | null>(null)
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
  const [editingDoc, setEditingDoc] = useState<GeneratedDocument | null>(null)
  const [activeTab, setActiveTab] = useState("generator")

  useEffect(() => {
    initializeDefaultTemplates()
  }, [])

  useEffect(() => {
    if (selectedType && !editingDoc) {
      const nextNumber = templateStorage.getNextNumber(selectedType)
      setVehicleData((prev) => ({ ...prev, numero: nextNumber.toString() }))
    }
  }, [selectedType, editingDoc])

  useEffect(() => {
    if (selectedType) {
      updatePreview()
    }
  }, [selectedType, style, vehicleData, selectedTemplateId])

  useEffect(() => {
    if (selectedTemplateId) {
      const template = templateStorage.getAll().find((t) => t.id === selectedTemplateId)
      if (template) {
        setStyle(template.style)
      }
    }
  }, [selectedTemplateId])

  const updatePreview = () => {
    if (!selectedType) return

    let customHtml = ""
    if (selectedTemplateId) {
      const template = templateStorage.getAll().find((t) => t.id === selectedTemplateId)
      if (template && template.isCustom) {
        customHtml = template.content
      }
    }

    const fullHTML = generateDocumentHTML(selectedType, vehicleData, style, customHtml)
    setPreviewHTML(fullHTML)
  }

  const handleGenerateDocument = () => {
    if (!selectedType) {
      toast({
        title: "Error",
        description: "Selecciona un tipo de documento primero",
        variant: "destructive",
      })
      return
    }

    if (!vehicleData.numero || !vehicleData.nombreCliente) {
      toast({
        title: "Error",
        description: "Completa al menos el número de documento y nombre del cliente",
        variant: "destructive",
      })
      return
    }

    if (!editingDoc && documentStorage.existsByNumber(vehicleData.numero, selectedType)) {
      toast({
        title: "Documento duplicado",
        description: "Ya existe un documento con este número. Por favor usa otro número.",
        variant: "destructive",
      })
      return
    }

    let customHtml = ""
    if (selectedTemplateId) {
      const template = templateStorage.getAll().find((t) => t.id === selectedTemplateId)
      if (template && template.isCustom) {
        customHtml = template.content
      }
    }

    const fullHTML = generateDocumentHTML(selectedType, vehicleData, style, customHtml)

    if (editingDoc) {
      const updatedDoc: GeneratedDocument = {
        ...editingDoc,
        vehicleData: { ...vehicleData },
        style: { ...style },
        htmlContent: fullHTML,
      }
      documentStorage.update(editingDoc.id, updatedDoc)

      toast({
        title: "Documento actualizado",
        description: "El documento ha sido actualizado exitosamente",
      })

      setEditingDoc(null)
      setViewingDoc(updatedDoc)
      setActiveTab("history")
    } else {
      const newDoc: GeneratedDocument = {
        id: generateId(),
        templateId: selectedTemplateId || generateId(),
        type: selectedType,
        vehicleData: { ...vehicleData },
        style: { ...style },
        generatedAt: new Date().toISOString(),
        htmlContent: fullHTML,
      }

      documentStorage.save(newDoc)

      templateStorage.updateLastNumber(selectedType, Number.parseInt(vehicleData.numero))

      toast({
        title: "Documento creado con éxito",
        description: "El documento se ha generado y guardado exitosamente",
      })

      setViewingDoc(newDoc)
      setActiveTab("history")
    }
  }

  const handlePrintDocument = (doc?: GeneratedDocument) => {
    const html = doc ? doc.htmlContent : previewHTML
    if (html) {
      const printWindow = window.open("", "_blank")
      if (printWindow) {
        printWindow.document.write(html)
        printWindow.document.close()
        printWindow.focus()
        printWindow.print()
      }
    }
  }

  const handleDownloadDocument = (doc?: GeneratedDocument) => {
    const html = doc ? doc.htmlContent : previewHTML
    if (html) {
      downloadHTML(html, `documento-${doc?.vehicleData.numero || "preview"}`)
    }
  }

  const handleViewDocument = (doc: GeneratedDocument) => {
    setViewingDoc(doc)
  }

  const handleEditDocument = (doc: GeneratedDocument) => {
    setEditingDoc(doc)
    setSelectedType(doc.type)
    setVehicleData(doc.vehicleData)
    setStyle(doc.style)
    setActiveTab("generator")

    toast({
      title: "Modo de edición",
      description: "Modifica los datos y haz clic en 'Generar y Guardar' para actualizar",
    })
  }

  const handleCustomTemplateSaved = () => {
    toast({
      title: "Plantilla guardada",
      description: "Tu plantilla personalizada ha sido creada exitosamente",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto p-6 space-y-6">
        <div className="text-center space-y-2 py-8">
          <h1 className="text-4xl font-bold tracking-tight">Sistema de Gestión de Documentos Vehiculares</h1>
          <p className="text-muted-foreground text-lg">
            Genera, personaliza e imprime todos tus documentos de venta de vehículos
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-5">
            <TabsTrigger value="generator" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Generador
            </TabsTrigger>
            <TabsTrigger value="customize" className="flex items-center gap-2" disabled={!selectedType}>
              <Settings className="w-4 h-4" />
              Personalizar
            </TabsTrigger>
            <TabsTrigger value="custom-templates" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Mis Plantillas
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />
              Historial
            </TabsTrigger>
            <TabsTrigger value="backup" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Backup
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="space-y-6">
            {!selectedType ? (
              <TemplateSelector
                onSelectTemplate={(type, templateId) => {
                  setSelectedType(type)
                  setSelectedTemplateId(templateId || null)
                }}
              />
            ) : (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                  {editingDoc && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm font-medium text-blue-900">
                        Editando documento No. {editingDoc.vehicleData.numero}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-2 bg-transparent"
                        onClick={() => {
                          setEditingDoc(null)
                          setSelectedType(null)
                          setVehicleData({
                            numero: "",
                            fecha: new Date().toISOString().split("T")[0],
                            nombreCliente: "",
                            cedula: "",
                            direccion: "",
                            telefono: "",
                            marcaVehiculo: "",
                            modeloVehiculo: "",
                            colorVehiculo: "",
                            anoVehiculo: "",
                            costoVehiculo: 0,
                            gastosVehiculo: 0,
                            ventaPesos: 0,
                            ventaDolares: 0,
                            beneficio: 0,
                          })
                        }}
                      >
                        Cancelar Edición
                      </Button>
                    </div>
                  )}
                  <VehicleDataForm data={vehicleData} onChange={setVehicleData} />
                  <div className="flex gap-3">
                    <Button
                      onClick={() => {
                        setSelectedType(null)
                        setSelectedTemplateId(null)
                        setEditingDoc(null)
                      }}
                      variant="outline"
                      className="flex-1"
                    >
                      Cambiar Tipo
                    </Button>
                    <Button onClick={handleGenerateDocument} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      {editingDoc ? "Actualizar" : "Generar y Guardar"}
                    </Button>
                  </div>
                </div>
                <div className="lg:sticky lg:top-6 h-fit">
                  {previewHTML && (
                    <DocumentPreview
                      htmlContent={previewHTML}
                      onPrint={() => handlePrintDocument()}
                      onDownload={() => handleDownloadDocument()}
                      title="Vista Previa en Tiempo Real"
                    />
                  )}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="customize" className="space-y-6">
            {selectedType && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <TemplateStyleEditor
                    style={style}
                    onChange={(newStyle) => {
                      setStyle(newStyle)
                      if (selectedTemplateId) {
                        const template = templateStorage.getAll().find((t) => t.id === selectedTemplateId)
                        if (template) {
                          templateStorage.save({ ...template, style: newStyle })
                        }
                      }
                    }}
                  />
                </div>
                <div className="lg:sticky lg:top-6 h-fit">
                  {previewHTML && (
                    <DocumentPreview
                      htmlContent={previewHTML}
                      onPrint={() => handlePrintDocument()}
                      onDownload={() => handleDownloadDocument()}
                      title="Vista Previa de Estilos"
                    />
                  )}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="custom-templates">
            {selectedType ? (
              <AdvancedTemplateEditor
                templateType={selectedType}
                initialStyle={style}
                onSave={(html, updatedStyle) => {
                  const template = templateStorage.getAll().find((t) => t.id === selectedTemplateId)
                  if (template) {
                    templateStorage.save({
                      ...template,
                      content: html,
                      style: updatedStyle,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  handleCustomTemplateSaved()
                }}
              />
            ) : (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground mb-4">Primero selecciona un tipo de plantilla desde el Generador</p>
                <Button onClick={() => setActiveTab("generator")}>Ir al Generador</Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="history">
            {viewingDoc ? (
              <div className="space-y-4">
                <Button onClick={() => setViewingDoc(null)} variant="outline">
                  Volver al Historial
                </Button>
                <DocumentPreview
                  htmlContent={viewingDoc.htmlContent}
                  onPrint={() => handlePrintDocument(viewingDoc)}
                  onDownload={() => handleDownloadDocument(viewingDoc)}
                  title={`Documento No. ${viewingDoc.vehicleData.numero}`}
                />
              </div>
            ) : (
              <DocumentHistory
                onViewDocument={handleViewDocument}
                onEditDocument={handleEditDocument}
                onPrintDocument={handlePrintDocument}
                onDownloadDocument={handleDownloadDocument}
              />
            )}
          </TabsContent>

          <TabsContent value="backup">
            <BackupManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
