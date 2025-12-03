// Tipos de documentos del sistema
export type DocumentType =
  | "cotizacion"
  | "conduce"
  | "contrato"
  | "financiamiento"
  | "seguro"
  | "conoce-cliente"
  | "inspeccion-vehiculo"
  | "descargo-vehiculo"
  | "reporte-venta"
  | "placa-provisional"
  | "recibo-pago"
  | "custom" // Plantillas personalizadas

// Datos del cliente y vehículo
export interface VehicleData {
  numero: string
  fecha: string
  nombreCliente: string
  cedula: string
  direccion: string
  telefono: string
  marcaVehiculo: string
  modeloVehiculo: string
  colorVehiculo: string
  anoVehiculo: string
  costoVehiculo: number
  gastosVehiculo: number
  ventaPesos: number
  ventaDolares: number
  beneficio: number
}

// Estilos personalizables de la plantilla
export interface TemplateStyle {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontSize: "small" | "medium" | "large"
  fontFamily: string
  headerBackground: string
  headerTextColor: string
  borderColor: string
  borderWidth: number
  borderRadius: number
  logoBase64?: string // Logo en formato base64
  showLogo: boolean
  companyName: string
  companyAddress: string
  companyPhone: string
}

// Plantilla completa
export interface DocumentTemplate {
  id: string
  type: DocumentType
  name: string
  description: string
  style: TemplateStyle
  content: string // HTML content
  createdAt: string
  updatedAt: string
  isCustom?: boolean
  lastNumber?: number // Último número usado para este tipo de documento
}

// Documento generado
export interface GeneratedDocument {
  id: string
  templateId: string
  type: DocumentType
  vehicleData: VehicleData
  style: TemplateStyle
  generatedAt: string
  htmlContent: string
  pdfUrl?: string
}

// Estilos por defecto
export const defaultTemplateStyle: TemplateStyle = {
  primaryColor: "#2563eb",
  secondaryColor: "#64748b",
  accentColor: "#f59e0b",
  textColor: "#1e293b",
  backgroundColor: "#ffffff",
  fontSize: "medium",
  fontFamily: "Arial, sans-serif",
  headerBackground: "#2563eb",
  headerTextColor: "#ffffff",
  borderColor: "#e2e8f0",
  borderWidth: 1,
  borderRadius: 8,
  logoBase64: "",
  showLogo: true,
  companyName: "Tu Empresa",
  companyAddress: "Dirección de la empresa",
  companyPhone: "(000) 000-0000",
}

// Nombres de documentos en español
export const documentTypeNames: Record<DocumentType, string> = {
  cotizacion: "Cotización",
  conduce: "Conduce de Entrada y Salida",
  contrato: "Contrato de Venta",
  financiamiento: "Financiamiento",
  seguro: "Seguro",
  "conoce-cliente": "Formulario Conoce Tu Cliente",
  "inspeccion-vehiculo": "Formulario de Inspección de Vehículo",
  "descargo-vehiculo": "Formulario Descargo de Vehículo",
  "reporte-venta": "Formulario Reporte de Venta",
  "placa-provisional": "Placa Provisional Electrónica",
  "recibo-pago": "Recibo de Pago",
  custom: "Plantilla Personalizada", // Nombre para plantillas personalizadas
}
