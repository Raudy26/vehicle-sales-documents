"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { DocumentType } from "@/lib/types"
import { documentTypeNames } from "@/lib/types"
import { templateStorage } from "@/lib/document-storage"
import { FileText, ChevronRight, Sparkles, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface TemplateSelectorProps {
  onSelectTemplate: (type: DocumentType, templateId?: string) => void
}

const documentIcons: Record<DocumentType, string> = {
  cotizacion: "📋",
  conduce: "🚗",
  contrato: "📝",
  financiamiento: "💰",
  seguro: "🛡️",
  "conoce-cliente": "👤",
  "inspeccion-vehiculo": "🔍",
  "descargo-vehiculo": "📄",
  "reporte-venta": "📊",
  "placa-provisional": "🏷️",
  "recibo-pago": "💵",
  custom: "✨",
}

const documentDescriptions: Record<DocumentType, string> = {
  cotizacion: "Genera una cotización con detalles del vehículo y precios",
  conduce: "Documento de entrada y salida de vehículo",
  contrato: "Contrato legal de compra-venta de vehículo",
  financiamiento: "Plan de financiamiento y cuotas",
  seguro: "Solicitud de seguro vehicular",
  "conoce-cliente": "Formulario KYC para validación del cliente",
  "inspeccion-vehiculo": "Reporte detallado de inspección del vehículo",
  "descargo-vehiculo": "Descargo de responsabilidad sobre el vehículo",
  "reporte-venta": "Reporte interno de transacción de venta",
  "placa-provisional": "Placa temporal para circulación",
  "recibo-pago": "Comprobante de pago recibido",
  custom: "Plantilla personalizada creada por ti",
}

export function TemplateSelector({ onSelectTemplate }: TemplateSelectorProps) {
  const { toast } = useToast()
  const [customTemplates, setCustomTemplates] = useState<any[]>([])

  useEffect(() => {
    loadCustomTemplates()
  }, [])

  const loadCustomTemplates = () => {
    const allTemplates = templateStorage.getAll()
    const customs = allTemplates.filter((t) => t.isCustom)
    setCustomTemplates(customs)
  }

  const handleDeleteCustomTemplate = (templateId: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (confirm("¿Estás seguro de que deseas eliminar esta plantilla personalizada?")) {
      templateStorage.delete(templateId)
      loadCustomTemplates()
      toast({
        title: "Plantilla eliminada",
        description: "La plantilla personalizada ha sido eliminada exitosamente",
      })
    }
  }

  const documentTypes: DocumentType[] = [
    "cotizacion",
    "conduce",
    "contrato",
    "financiamiento",
    "seguro",
    "conoce-cliente",
    "inspeccion-vehiculo",
    "descargo-vehiculo",
    "reporte-venta",
    "placa-provisional",
    "recibo-pago",
  ]

  return (
    <div className="space-y-6">
      {customTemplates.length > 0 && (
        <Card className="w-full border-primary/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Mis Plantillas Personalizadas
            </CardTitle>
            <CardDescription>Plantillas que has creado y personalizado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {customTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => onSelectTemplate("custom", template.id)}
                  className="group relative border-2 border-primary/30 rounded-lg p-5 hover:border-primary hover:shadow-lg transition-all text-left bg-card"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{documentIcons.custom}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        Custom
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => handleDeleteCustomTemplate(template.id, e)}
                      >
                        <Trash2 className="w-3 h-3 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors">
                    {template.name}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">{template.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Plantillas predefinidas */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Plantillas Predefinidas
          </CardTitle>
          <CardDescription>Elige el documento que deseas generar o personalizar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documentTypes.map((type) => (
              <button
                key={type}
                onClick={() => onSelectTemplate(type)}
                className="group relative border rounded-lg p-5 hover:border-primary hover:shadow-lg transition-all text-left bg-card"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{documentIcons[type]}</span>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="font-semibold text-base mb-2 group-hover:text-primary transition-colors">
                  {documentTypeNames[type]}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">{documentDescriptions[type]}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
