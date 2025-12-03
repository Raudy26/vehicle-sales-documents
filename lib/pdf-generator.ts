// Generar PDF desde HTML
export async function generatePDF(htmlContent: string, filename: string): Promise<void> {
  // Abrir ventana de impresión
  const printWindow = window.open("", "_blank")

  if (!printWindow) {
    throw new Error("No se pudo abrir la ventana de impresión")
  }

  printWindow.document.write(htmlContent)
  printWindow.document.close()

  // Esperar a que cargue el contenido
  printWindow.onload = () => {
    printWindow.focus()
    printWindow.print()
  }
}

// Descargar HTML como archivo
export function downloadHTML(htmlContent: string, filename: string): void {
  const blob = new Blob([htmlContent], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${filename}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
