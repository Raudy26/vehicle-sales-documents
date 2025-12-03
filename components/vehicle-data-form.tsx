"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { VehicleData } from "@/lib/types"
import { Car, User, DollarSign, Calendar } from "lucide-react"

interface VehicleDataFormProps {
  data: VehicleData
  onChange: (data: VehicleData) => void
}

export function VehicleDataForm({ data, onChange }: VehicleDataFormProps) {
  const updateData = (field: keyof VehicleData, value: string | number) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Datos del Vehículo y Cliente</CardTitle>
        <CardDescription>Ingresa la información que se mostrará en el documento</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Información del Documento */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Información del Documento</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="numero">Número de Documento</Label>
              <Input
                id="numero"
                value={data.numero}
                onChange={(e) => updateData("numero", e.target.value)}
                placeholder="001-2024"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fecha">Fecha</Label>
              <Input id="fecha" type="date" value={data.fecha} onChange={(e) => updateData("fecha", e.target.value)} />
            </div>
          </div>
        </div>

        {/* Información del Cliente */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Información del Cliente</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombreCliente">Nombre Completo</Label>
              <Input
                id="nombreCliente"
                value={data.nombreCliente}
                onChange={(e) => updateData("nombreCliente", e.target.value)}
                placeholder="Juan Pérez"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cedula">Cédula</Label>
              <Input
                id="cedula"
                value={data.cedula}
                onChange={(e) => updateData("cedula", e.target.value)}
                placeholder="000-0000000-0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="direccion">Dirección</Label>
              <Input
                id="direccion"
                value={data.direccion}
                onChange={(e) => updateData("direccion", e.target.value)}
                placeholder="Calle Principal #123"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                type="tel"
                value={data.telefono}
                onChange={(e) => updateData("telefono", e.target.value)}
                placeholder="(809) 123-4567"
              />
            </div>
          </div>
        </div>

        {/* Información del Vehículo */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Car className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Información del Vehículo</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="marcaVehiculo">Marca</Label>
              <Input
                id="marcaVehiculo"
                value={data.marcaVehiculo}
                onChange={(e) => updateData("marcaVehiculo", e.target.value)}
                placeholder="Toyota"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="modeloVehiculo">Modelo</Label>
              <Input
                id="modeloVehiculo"
                value={data.modeloVehiculo}
                onChange={(e) => updateData("modeloVehiculo", e.target.value)}
                placeholder="Corolla"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="colorVehiculo">Color</Label>
              <Input
                id="colorVehiculo"
                value={data.colorVehiculo}
                onChange={(e) => updateData("colorVehiculo", e.target.value)}
                placeholder="Blanco"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="anoVehiculo">Año</Label>
              <Input
                id="anoVehiculo"
                value={data.anoVehiculo}
                onChange={(e) => updateData("anoVehiculo", e.target.value)}
                placeholder="2024"
              />
            </div>
          </div>
        </div>

        {/* Información Financiera */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Información Financiera</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="costoVehiculo">Costo del Vehículo (DOP)</Label>
              <Input
                id="costoVehiculo"
                type="number"
                value={data.costoVehiculo}
                onChange={(e) => updateData("costoVehiculo", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gastosVehiculo">Gastos (DOP)</Label>
              <Input
                id="gastosVehiculo"
                type="number"
                value={data.gastosVehiculo}
                onChange={(e) => updateData("gastosVehiculo", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ventaPesos">Venta en Pesos (DOP)</Label>
              <Input
                id="ventaPesos"
                type="number"
                value={data.ventaPesos}
                onChange={(e) => updateData("ventaPesos", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ventaDolares">Venta en Dólares (USD)</Label>
              <Input
                id="ventaDolares"
                type="number"
                value={data.ventaDolares}
                onChange={(e) => updateData("ventaDolares", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="beneficio">Beneficio (DOP)</Label>
              <Input
                id="beneficio"
                type="number"
                value={data.beneficio}
                onChange={(e) => updateData("beneficio", Number.parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className="font-semibold text-lg"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
