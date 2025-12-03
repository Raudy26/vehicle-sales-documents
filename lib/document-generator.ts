import type { VehicleData, TemplateStyle } from "./types"

export function generateDocumentHTML(
  type: string,
  templateContent: string,
  vehicleData: VehicleData,
  style: TemplateStyle,
): string {
  // Reemplazar variables en el template
  let html = templateContent

  // Variables de datos
  const variables: Record<string, string> = {
    "{{numero}}": vehicleData.numero,
    "{{fecha}}": vehicleData.fecha,
    "{{nombreCliente}}": vehicleData.nombreCliente,
    "{{cedula}}": vehicleData.cedula,
    "{{direccion}}": vehicleData.direccion,
    "{{telefono}}": vehicleData.telefono,
    "{{marcaVehiculo}}": vehicleData.marcaVehiculo,
    "{{modeloVehiculo}}": vehicleData.modeloVehiculo,
    "{{colorVehiculo}}": vehicleData.colorVehiculo,
    "{{anoVehiculo}}": vehicleData.anoVehiculo,
    "{{costoVehiculo}}": formatCurrency(vehicleData.costoVehiculo),
    "{{gastosVehiculo}}": formatCurrency(vehicleData.gastosVehiculo),
    "{{ventaPesos}}": formatCurrency(vehicleData.ventaPesos),
    "{{ventaDolares}}": formatCurrency(vehicleData.ventaDolares),
    "{{beneficio}}": formatCurrency(vehicleData.beneficio),
  }

  // Variables de estilo/empresa
  const styleVariables: Record<string, string> = {
    "{{companyName}}": style.companyName,
    "{{companyAddress}}": style.companyAddress,
    "{{companyPhone}}": style.companyPhone,
  }

  // Reemplazar todas las variables
  Object.entries({ ...variables, ...styleVariables }).forEach(([key, value]) => {
    html = html.split(key).join(value)
  })

  return html
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-DO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate)
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
