"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { documentStorage } from "@/lib/document-storage"
import type { GeneratedDocument, DocumentType } from "@/lib/types"
import { documentTypeNames } from "@/lib/types"
import { Eye, Trash2, Download, Calendar, Search, Filter, Edit } from "lucide-react"
import { formatDate } from "@/lib/document-generator"
import { useToast } from "@/hooks/use-toast"

interface DocumentHistoryProps {
  onViewDocument: (doc: GeneratedDocument) => void
  onEditDocument: (doc: GeneratedDocument) => void
  onPrintDocument: (doc: GeneratedDocument) => void
  onDownloadDocument: (doc: GeneratedDocument) => void
}

export function DocumentHistory({
  onViewDocument,
  onEditDocument,
  onPrintDocument,
  onDownloadDocument,
}: DocumentHistoryProps) {
  const { toast } = useToast()
  const [documents, setDocuments] = useState<GeneratedDocument[]>([])
  const [filteredDocs, setFilteredDocs] = useState<GeneratedDocument[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<DocumentType | "all">("all")

  useEffect(() => {
    loadDocuments()
  }, [])

  useEffect(() => {
    filterDocuments()
  }, [documents, searchTerm, filterType])

  const loadDocuments = () => {
    const docs = documentStorage.getAll()
    setDocuments(docs)
  }

  const filterDocuments = () => {
    let filtered = [...documents]

    if (filterType !== "all") {
      filtered = filtered.filter((doc) => doc.type === filterType)
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (doc) =>
          doc.vehicleData.nombreCliente.toLowerCase().includes(search) ||
          doc.vehicleData.cedula.toLowerCase().includes(search) ||
          doc.vehicleData.marcaVehiculo.toLowerCase().includes(search) ||
          doc.vehicleData.modeloVehiculo.toLowerCase().includes(search) ||
          doc.vehicleData.numero.toLowerCase().includes(search),
      )
    }

    setFilteredDocs(filtered)
  }

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este documento?")) {
      documentStorage.delete(id)
      loadDocuments()

      toast({
        title: "Documento eliminado",
        description: "El documento ha sido eliminado exitosamente",
      })
    }
  }

  const handleDeleteAll = () => {
    if (confirm("¿Estás seguro de eliminar TODOS los documentos? Esta acción no se puede deshacer.")) {
      documentStorage.deleteAll()
      loadDocuments()

      toast({
        title: "Todos los documentos eliminados",
        description: "Se han eliminado todos los documentos del historial",
      })
    }
  }

  const getTypeColor = (type: DocumentType): string => {
    const colors: Record<DocumentType, string> = {
      cotizacion: "bg-blue-500",
      conduce: "bg-green-500",
      contrato: "bg-purple-500",
      financiamiento: "bg-yellow-500",
      seguro: "bg-red-500",
      "conoce-cliente": "bg-indigo-500",
      "inspeccion-vehiculo": "bg-pink-500",
      "descargo-vehiculo": "bg-orange-500",
      "reporte-venta": "bg-teal-500",
      "placa-provisional": "bg-cyan-500",
      "recibo-pago": "bg-emerald-500",
      custom: "bg-violet-500",
    }
    return colors[type] || "bg-gray-500"
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Historial de Documentos</CardTitle>
            <CardDescription>
              {filteredDocs.length} documento{filteredDocs.length !== 1 ? "s" : ""} generado
              {filteredDocs.length !== 1 ? "s" : ""}
            </CardDescription>
          </div>
          {documents.length > 0 && (
            <Button variant="destructive" size="sm" onClick={handleDeleteAll}>
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar Todo
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por cliente, cédula, vehículo o número..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={(value) => setFilterType(value as DocumentType | "all")}>
            <SelectTrigger className="w-64">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filtrar por tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los tipos</SelectItem>
              {Object.entries(documentTypeNames).map(([key, name]) => (
                <SelectItem key={key} value={key}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-2">
              {documents.length === 0
                ? "No hay documentos generados aún"
                : "No se encontraron documentos con los filtros aplicados"}
            </p>
            {documents.length === 0 && (
              <p className="text-sm text-muted-foreground">Genera tu primer documento desde el editor</p>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDocs.map((doc) => (
              <div key={doc.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getTypeColor(doc.type)}>{documentTypeNames[doc.type]}</Badge>
                      <span className="text-sm font-mono text-muted-foreground">No. {doc.vehicleData.numero}</span>
                    </div>

                    <h4 className="font-semibold text-lg mb-1">{doc.vehicleData.nombreCliente}</h4>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Cédula:</span> {doc.vehicleData.cedula}
                      </div>
                      <div>
                        <span className="font-medium">Vehículo:</span> {doc.vehicleData.marcaVehiculo}{" "}
                        {doc.vehicleData.modeloVehiculo}
                      </div>
                      <div>
                        <span className="font-medium">Año:</span> {doc.vehicleData.anoVehiculo}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(doc.generatedAt)}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => onViewDocument(doc)} title="Ver documento">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onEditDocument(doc)} title="Editar documento">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => onDownloadDocument(doc)} title="Descargar">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(doc.id)} title="Eliminar">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
