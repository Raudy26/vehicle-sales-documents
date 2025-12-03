import type { DocumentTemplate, GeneratedDocument, DocumentType } from "./types"
import { defaultTemplateStyle } from "./types"

// Simulación de base de datos en localStorage
const STORAGE_KEYS = {
  TEMPLATES: "vehicle_doc_templates",
  DOCUMENTS: "vehicle_generated_docs",
  BACKUP_PATH: "vehicle_doc_backup_path", // Ruta donde guardar backups
}

// Gestión de plantillas
export const templateStorage = {
  getAll(): DocumentTemplate[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.TEMPLATES)
    return data ? JSON.parse(data) : []
  },

  getByType(type: DocumentType): DocumentTemplate | null {
    const templates = this.getAll()
    return templates.find((t) => t.type === type) || null
  },

  getNextNumber(type: DocumentType): number {
    const template = this.getByType(type)
    if (!template) return 1
    const nextNumber = (template.lastNumber || 0) + 1
    return nextNumber
  },

  updateLastNumber(type: DocumentType, number: number): void {
    const templates = this.getAll()
    const index = templates.findIndex((t) => t.type === type)
    if (index >= 0) {
      templates[index].lastNumber = number
      templates[index].updatedAt = new Date().toISOString()
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates))
    }
  },

  save(template: DocumentTemplate): void {
    const templates = this.getAll()
    const index = templates.findIndex((t) => t.id === template.id)

    if (index >= 0) {
      templates[index] = { ...template, updatedAt: new Date().toISOString() }
    } else {
      templates.push(template)
    }

    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates))
  },

  delete(id: string): void {
    const templates = this.getAll().filter((t) => t.id !== id)
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates))
  },
}

// Gestión de documentos generados
export const documentStorage = {
  getAll(): GeneratedDocument[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.DOCUMENTS)
    return data ? JSON.parse(data) : []
  },

  getById(id: string): GeneratedDocument | null {
    const docs = this.getAll()
    return docs.find((d) => d.id === id) || null
  },

  getByType(type: DocumentType): GeneratedDocument[] {
    return this.getAll().filter((d) => d.type === type)
  },

  existsByNumber(numero: string, type: DocumentType): boolean {
    const docs = this.getAll()
    return docs.some((d) => d.vehicleData.numero === numero && d.type === type)
  },

  save(document: GeneratedDocument): void {
    const documents = this.getAll()
    const index = documents.findIndex((d) => d.id === document.id)

    if (index >= 0) {
      documents[index] = document
    } else {
      documents.unshift(document) // Más recientes primero
    }

    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(documents))
  },

  update(id: string, document: GeneratedDocument): void {
    const documents = this.getAll()
    const index = documents.findIndex((d) => d.id === id)

    if (index >= 0) {
      documents[index] = { ...document, id } // Mantener el mismo ID
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(documents))
    }
  },

  delete(id: string): void {
    const documents = this.getAll().filter((d) => d.id !== id)
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(documents))
  },

  deleteAll(): void {
    localStorage.removeItem(STORAGE_KEYS.DOCUMENTS)
  },
}

// Generar ID único
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Inicializar plantillas por defecto
export function initializeDefaultTemplates(): void {
  const templates = templateStorage.getAll()

  if (templates.length === 0) {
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

    documentTypes.forEach((type) => {
      const template: DocumentTemplate = {
        id: generateId(),
        type,
        name: `Plantilla ${type}`,
        description: `Plantilla base para ${type}`,
        style: { ...defaultTemplateStyle },
        content: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      templateStorage.save(template)
    })
  }
}

export const backupStorage = {
  // Guardar ruta de backup preferida
  setBackupPath(path: string): void {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEYS.BACKUP_PATH, path)
  },

  getBackupPath(): string {
    if (typeof window === "undefined") return ""
    return localStorage.getItem(STORAGE_KEYS.BACKUP_PATH) || ""
  },

  // Exportar todo a JSON
  exportAll(): string {
    const data = {
      templates: templateStorage.getAll(),
      documents: documentStorage.getAll(),
      exportDate: new Date().toISOString(),
      version: "1.0",
    }
    return JSON.stringify(data, null, 2)
  },

  // Importar desde JSON
  importAll(jsonData: string): { success: boolean; message: string } {
    try {
      const data = JSON.parse(jsonData)

      if (!data.templates || !data.documents) {
        return { success: false, message: "Formato de archivo inválido" }
      }

      // Guardar templates
      localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(data.templates))

      // Guardar documentos
      localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(data.documents))

      return {
        success: true,
        message: `Backup restaurado: ${data.templates.length} plantillas y ${data.documents.length} documentos`,
      }
    } catch (error) {
      return { success: false, message: "Error al leer el archivo de backup" }
    }
  },

  // Crear backup automático
  createAutoBackup(): Blob {
    const jsonData = this.exportAll()
    const filename = `vehicle_docs_backup_${new Date().toISOString().split("T")[0]}.json`
    return new Blob([jsonData], { type: "application/json" })
  },

  // Descargar backup
  downloadBackup(): void {
    const blob = this.createAutoBackup()
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `vehicle_docs_backup_${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },
}
