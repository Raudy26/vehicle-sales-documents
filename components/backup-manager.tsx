"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Download, Upload, Database, FolderOpen, CheckCircle, AlertCircle } from "lucide-react"
import { backupStorage } from "@/lib/document-storage"

export function BackupManager() {
  const [backupPath, setBackupPath] = useState(backupStorage.getBackupPath())
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSaveBackupPath = () => {
    backupStorage.setBackupPath(backupPath)
    setMessage({ type: "success", text: "Ruta de backup guardada correctamente" })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleExportBackup = () => {
    backupStorage.downloadBackup()
    setMessage({
      type: "success",
      text: "Backup exportado correctamente. Verifica tu carpeta de descargas.",
    })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleImportBackup = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      const result = backupStorage.importAll(content)

      if (result.success) {
        setMessage({ type: "success", text: result.message })
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      } else {
        setMessage({ type: "error", text: result.message })
      }

      setTimeout(() => setMessage(null), 5000)
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Configuración de Backup
          </CardTitle>
          <CardDescription>Gestiona los backups de tus plantillas y documentos generados</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="backupPath">Ruta de Backup Automático (Opcional)</Label>
              <div className="flex gap-2">
                <Input
                  id="backupPath"
                  value={backupPath}
                  onChange={(e) => setBackupPath(e.target.value)}
                  placeholder="Ej: C:\Backups\VehiculosDocs"
                />
                <Button onClick={handleSaveBackupPath}>
                  <FolderOpen className="w-4 h-4 mr-2" />
                  Guardar
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Esta ruta es solo referencia. Los backups se descargarán en tu carpeta de descargas.
              </p>
            </div>

            {message && (
              <Alert variant={message.type === "error" ? "destructive" : "default"}>
                {message.type === "success" ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                <AlertDescription>{message.text}</AlertDescription>
              </Alert>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button onClick={handleExportBackup} className="w-full" variant="default">
              <Download className="w-4 h-4 mr-2" />
              Exportar Backup
            </Button>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportBackup}
                className="hidden"
              />
              <Button onClick={() => fileInputRef.current?.click()} className="w-full" variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Importar Backup
              </Button>
            </div>
          </div>

          <Alert>
            <AlertDescription className="text-sm space-y-2">
              <p className="font-semibold">Información importante:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>Los datos se guardan automáticamente en el navegador (localStorage)</li>
                <li>Exporta backups regularmente para no perder información</li>
                <li>El archivo de backup contiene todas tus plantillas y documentos</li>
                <li>Importar un backup reemplazará todos los datos actuales</li>
              </ul>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  )
}
