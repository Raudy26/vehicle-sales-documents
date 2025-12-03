"use client"

import { useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Printer, FileText, ZoomIn, ZoomOut } from "lucide-react"
import { useState } from "react"

interface DocumentPreviewProps {
  htmlContent: string
  onPrint?: () => void
  onDownload?: () => void
  title?: string
}

export function DocumentPreview({
  htmlContent,
  onPrint,
  onDownload,
  title = "Vista Previa del Documento",
}: DocumentPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [zoom, setZoom] = useState(100)

  useEffect(() => {
    if (iframeRef.current && htmlContent) {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow?.document

      if (doc) {
        doc.open()
        doc.write(htmlContent)
        doc.close()
      }
    }
  }, [htmlContent])

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 10, 150))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 10, 50))
  }

  return (
    <Card className="w-full h-full flex flex-col">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          {title}
        </CardTitle>
        <div className="flex gap-2 items-center">
          <div className="flex items-center gap-1 mr-2">
            <Button onClick={handleZoomOut} variant="outline" size="icon">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-sm font-medium min-w-[50px] text-center">{zoom}%</span>
            <Button onClick={handleZoomIn} variant="outline" size="icon">
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
          {onDownload && (
            <Button onClick={onDownload} variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </Button>
          )}
          {onPrint && (
            <Button onClick={onPrint} size="sm">
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-2 min-h-[1000px] overflow-auto bg-slate-50">
        <div className="w-full h-full bg-white shadow-lg">
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: "top left",
              width: `${100 * (100 / zoom)}%`,
              height: `${100 * (100 / zoom)}%`,
              minHeight: "1000px",
            }}
            title="Document Preview"
            sandbox="allow-same-origin"
          />
        </div>
      </CardContent>
    </Card>
  )
}
