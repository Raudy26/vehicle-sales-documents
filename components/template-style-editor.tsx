"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import type { TemplateStyle } from "@/lib/types"
import { Palette, Type, Layout, ImageIcon, Building2, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TemplateStyleEditorProps {
  style: TemplateStyle
  onChange: (style: TemplateStyle) => void
}

export function TemplateStyleEditor({ style, onChange }: TemplateStyleEditorProps) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const updateStyle = (updates: Partial<TemplateStyle>) => {
    onChange({ ...style, ...updates })
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const base64 = e.target?.result as string
      updateStyle({ logoBase64: base64 })
    }
    reader.readAsDataURL(file)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Editor de Estilos de Plantilla</CardTitle>
        <CardDescription>
          Personaliza colores, fuentes, logos y todos los aspectos visuales de tu documento
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="colors" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="colors">
              <Palette className="w-4 h-4 mr-2" />
              Colores
            </TabsTrigger>
            <TabsTrigger value="typography">
              <Type className="w-4 h-4 mr-2" />
              Tipografía
            </TabsTrigger>
            <TabsTrigger value="layout">
              <Layout className="w-4 h-4 mr-2" />
              Layout
            </TabsTrigger>
            <TabsTrigger value="logo">
              <ImageIcon className="w-4 h-4 mr-2" />
              Logo
            </TabsTrigger>
            <TabsTrigger value="company">
              <Building2 className="w-4 h-4 mr-2" />
              Empresa
            </TabsTrigger>
          </TabsList>

          {/* Colores */}
          <TabsContent value="colors" className="space-y-6 mt-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Color Primario</Label>
                <div className="flex gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={style.primaryColor}
                    onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.primaryColor}
                    onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Color Secundario</Label>
                <div className="flex gap-2">
                  <Input
                    id="secondaryColor"
                    type="color"
                    value={style.secondaryColor}
                    onChange={(e) => updateStyle({ secondaryColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.secondaryColor}
                    onChange={(e) => updateStyle({ secondaryColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accentColor">Color de Acento</Label>
                <div className="flex gap-2">
                  <Input
                    id="accentColor"
                    type="color"
                    value={style.accentColor}
                    onChange={(e) => updateStyle({ accentColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.accentColor}
                    onChange={(e) => updateStyle({ accentColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="textColor">Color de Texto</Label>
                <div className="flex gap-2">
                  <Input
                    id="textColor"
                    type="color"
                    value={style.textColor}
                    onChange={(e) => updateStyle({ textColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.textColor}
                    onChange={(e) => updateStyle({ textColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="backgroundColor">Color de Fondo</Label>
                <div className="flex gap-2">
                  <Input
                    id="backgroundColor"
                    type="color"
                    value={style.backgroundColor}
                    onChange={(e) => updateStyle({ backgroundColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.backgroundColor}
                    onChange={(e) => updateStyle({ backgroundColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="headerBackground">Fondo del Encabezado</Label>
                <div className="flex gap-2">
                  <Input
                    id="headerBackground"
                    type="color"
                    value={style.headerBackground}
                    onChange={(e) => updateStyle({ headerBackground: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.headerBackground}
                    onChange={(e) => updateStyle({ headerBackground: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="headerTextColor">Texto del Encabezado</Label>
                <div className="flex gap-2">
                  <Input
                    id="headerTextColor"
                    type="color"
                    value={style.headerTextColor}
                    onChange={(e) => updateStyle({ headerTextColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.headerTextColor}
                    onChange={(e) => updateStyle({ headerTextColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="borderColor">Color de Borde</Label>
                <div className="flex gap-2">
                  <Input
                    id="borderColor"
                    type="color"
                    value={style.borderColor}
                    onChange={(e) => updateStyle({ borderColor: e.target.value })}
                    className="h-10 w-20"
                  />
                  <Input
                    type="text"
                    value={style.borderColor}
                    onChange={(e) => updateStyle({ borderColor: e.target.value })}
                    placeholder="#000000"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="text-sm font-medium mb-3">Vista Previa de Colores</h4>
              <div className="grid grid-cols-4 gap-3">
                <div className="space-y-1">
                  <div className="h-16 rounded border" style={{ backgroundColor: style.primaryColor }} />
                  <p className="text-xs text-center text-muted-foreground">Primario</p>
                </div>
                <div className="space-y-1">
                  <div className="h-16 rounded border" style={{ backgroundColor: style.secondaryColor }} />
                  <p className="text-xs text-center text-muted-foreground">Secundario</p>
                </div>
                <div className="space-y-1">
                  <div className="h-16 rounded border" style={{ backgroundColor: style.accentColor }} />
                  <p className="text-xs text-center text-muted-foreground">Acento</p>
                </div>
                <div className="space-y-1">
                  <div className="h-16 rounded border" style={{ backgroundColor: style.headerBackground }} />
                  <p className="text-xs text-center text-muted-foreground">Encabezado</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Tipografía */}
          <TabsContent value="typography" className="space-y-6 mt-6">
            <div className="space-y-2">
              <Label htmlFor="fontFamily">Familia de Fuente</Label>
              <Select value={style.fontFamily} onValueChange={(value) => updateStyle({ fontFamily: value })}>
                <SelectTrigger id="fontFamily">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Arial, sans-serif">Arial</SelectItem>
                  <SelectItem value="'Times New Roman', serif">Times New Roman</SelectItem>
                  <SelectItem value="'Courier New', monospace">Courier New</SelectItem>
                  <SelectItem value="Georgia, serif">Georgia</SelectItem>
                  <SelectItem value="Verdana, sans-serif">Verdana</SelectItem>
                  <SelectItem value="'Trebuchet MS', sans-serif">Trebuchet MS</SelectItem>
                  <SelectItem value="'Lucida Console', monospace">Lucida Console</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fontSize">Tamaño de Fuente</Label>
              <Select
                value={style.fontSize}
                onValueChange={(value: "small" | "medium" | "large") => updateStyle({ fontSize: value })}
              >
                <SelectTrigger id="fontSize">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Pequeño (12px)</SelectItem>
                  <SelectItem value="medium">Mediano (14px)</SelectItem>
                  <SelectItem value="large">Grande (16px)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="pt-4">
              <h4 className="text-sm font-medium mb-3">Vista Previa de Texto</h4>
              <div
                className="p-6 border rounded-lg"
                style={{
                  fontFamily: style.fontFamily,
                  fontSize: style.fontSize === "small" ? "12px" : style.fontSize === "medium" ? "14px" : "16px",
                  color: style.textColor,
                }}
              >
                <h3 className="text-xl font-bold mb-2">Título de Ejemplo</h3>
                <p className="mb-2">
                  Este es un párrafo de ejemplo para mostrar cómo se verá el texto en tu documento.
                </p>
                <p className="text-sm" style={{ color: style.secondaryColor }}>
                  Texto secundario en color secundario
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Layout */}
          <TabsContent value="layout" className="space-y-6 mt-6">
            <div className="space-y-4">
              <Label htmlFor="borderWidth">Ancho de Borde: {style.borderWidth}px</Label>
              <Slider
                id="borderWidth"
                min={0}
                max={5}
                step={1}
                value={[style.borderWidth]}
                onValueChange={([value]) => updateStyle({ borderWidth: value })}
              />
            </div>

            <div className="space-y-4">
              <Label htmlFor="borderRadius">Radio de Borde: {style.borderRadius}px</Label>
              <Slider
                id="borderRadius"
                min={0}
                max={20}
                step={2}
                value={[style.borderRadius]}
                onValueChange={([value]) => updateStyle({ borderRadius: value })}
              />
            </div>

            <div className="pt-4">
              <h4 className="text-sm font-medium mb-3">Vista Previa de Bordes</h4>
              <div className="space-y-3">
                <div
                  className="p-4"
                  style={{
                    border: `${style.borderWidth}px solid ${style.borderColor}`,
                    borderRadius: `${style.borderRadius}px`,
                  }}
                >
                  <p className="text-sm">Ejemplo de sección con bordes personalizados</p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Logo */}
          <TabsContent value="logo" className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="showLogo">Mostrar Logo</Label>
                <p className="text-sm text-muted-foreground">Incluir logo en el encabezado del documento</p>
              </div>
              <Switch
                id="showLogo"
                checked={style.showLogo}
                onCheckedChange={(checked) => updateStyle({ showLogo: checked })}
              />
            </div>

            {style.showLogo && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Subir Logo desde tu PC</Label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Seleccionar Logo
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Formatos: PNG, JPG, GIF, SVG. El logo se guardará localmente en el sistema.
                  </p>
                </div>

                {style.logoBase64 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => updateStyle({ logoBase64: "" })}
                  >
                    Eliminar Logo
                  </Button>
                )}
              </div>
            )}

            {style.showLogo && style.logoBase64 && (
              <div className="pt-4">
                <h4 className="text-sm font-medium mb-3">Vista Previa del Logo</h4>
                <div className="p-6 border rounded-lg bg-muted/50 flex items-center justify-center">
                  <img
                    src={style.logoBase64 || "/placeholder.svg"}
                    alt="Logo preview"
                    className="max-h-20 max-w-40 object-contain"
                  />
                </div>
              </div>
            )}
          </TabsContent>

          {/* Información de Empresa */}
          <TabsContent value="company" className="space-y-6 mt-6">
            <div className="space-y-2">
              <Label htmlFor="companyName">Nombre de la Empresa</Label>
              <Input
                id="companyName"
                type="text"
                value={style.companyName}
                onChange={(e) => updateStyle({ companyName: e.target.value })}
                placeholder="Tu Empresa S.A."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyAddress">Dirección</Label>
              <Input
                id="companyAddress"
                type="text"
                value={style.companyAddress}
                onChange={(e) => updateStyle({ companyAddress: e.target.value })}
                placeholder="Calle Principal #123, Santo Domingo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyPhone">Teléfono</Label>
              <Input
                id="companyPhone"
                type="tel"
                value={style.companyPhone}
                onChange={(e) => updateStyle({ companyPhone: e.target.value })}
                placeholder="(809) 123-4567"
              />
            </div>

            <div className="pt-4">
              <h4 className="text-sm font-medium mb-3">Vista Previa</h4>
              <div className="p-6 border rounded-lg space-y-1">
                <p className="font-bold text-lg">{style.companyName}</p>
                <p className="text-sm text-muted-foreground">{style.companyAddress}</p>
                <p className="text-sm text-muted-foreground">{style.companyPhone}</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
