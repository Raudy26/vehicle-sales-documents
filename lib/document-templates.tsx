import type { DocumentType, VehicleData, TemplateStyle } from "./types"

export function generateDocumentHTML(
  type: DocumentType,
  vehicleData: VehicleData,
  style: TemplateStyle,
  customHtml?: string,
): string {
  const templateHtml = customHtml || getTemplateHTMLByType(type)
  let html = templateHtml

  // Reemplazar todas las variables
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
    "{{companyName}}": style.companyName,
    "{{companyAddress}}": style.companyAddress,
    "{{companyPhone}}": style.companyPhone,
    "{{logoBase64}}": style.logoBase64 || "",
  }

  Object.entries(variables).forEach(([key, value]) => {
    html = html.split(key).join(value || "")
  })

  return wrapWithStyles(html, style)
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
    minimumFractionDigits: 2,
  }).format(value)
}

function wrapWithStyles(content: string, style: TemplateStyle): string {
  const fontSize = style.fontSize === "small" ? "12px" : style.fontSize === "large" ? "16px" : "14px"

  return `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Documento</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: ${style.fontFamily};
      font-size: ${fontSize};
      color: ${style.textColor};
      background-color: #f5f5f5;
      padding: 20px;
      line-height: 1.6;
    }
    .document {
      max-width: 21cm;
      margin: 0 auto;
      background: ${style.backgroundColor};
      padding: 40px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 3px solid ${style.primaryColor};
    }
    .logo img { max-width: 180px; height: auto; }
    .company-info { text-align: right; }
    .company-name {
      font-size: 20px;
      font-weight: bold;
      color: ${style.primaryColor};
      margin-bottom: 5px;
    }
    .company-details {
      font-size: 12px;
      color: ${style.secondaryColor};
      line-height: 1.4;
    }
    .title {
      text-align: center;
      font-size: 22px;
      font-weight: bold;
      color: ${style.headerTextColor};
      background: ${style.headerBackground};
      padding: 15px;
      margin: 25px 0;
      border-radius: ${style.borderRadius}px;
    }
    .section {
      margin: 25px 0;
    }
    .section-title {
      font-size: 15px;
      font-weight: bold;
      color: ${style.primaryColor};
      background-color: ${style.primaryColor}15;
      padding: 10px 15px;
      margin-bottom: 15px;
      border-left: 4px solid ${style.primaryColor};
    }
    .field-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      margin: 10px 0;
    }
    .field {
      margin: 8px 0;
    }
    .field-label {
      font-weight: 600;
      color: ${style.secondaryColor};
      font-size: 11px;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .field-value {
      padding: 8px 12px;
      background-color: #f9fafb;
      border: ${style.borderWidth}px solid ${style.borderColor};
      border-radius: 4px;
      min-height: 36px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
    }
    th, td {
      padding: 10px;
      text-align: left;
      border: 1px solid ${style.borderColor};
    }
    th {
      background-color: ${style.primaryColor};
      color: white;
      font-weight: bold;
      font-size: 13px;
    }
    tr:nth-child(even) { background-color: #f9fafb; }
    .signature-section {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 50px;
      margin-top: 60px;
    }
    .signature-box {
      text-align: center;
    }
    .signature-line {
      border-top: 2px solid ${style.textColor};
      margin: 60px 20px 15px;
    }
    .signature-label {
      font-size: 11px;
      color: ${style.secondaryColor};
      text-transform: uppercase;
      margin-bottom: 40px;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid ${style.borderColor};
      text-align: center;
      font-size: 11px;
      color: ${style.secondaryColor};
    }
    @media print {
      body { padding: 0; background: white; }
      .document { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="document">
    ${content}
  </div>
</body>
</html>
  `
}

function getTemplateHTMLByType(type: DocumentType): string {
  const templates: Record<DocumentType, string> = {
    cotizacion: getCotizacionTemplate(),
    conduce: getConduceTemplate(),
    contrato: getContratoTemplate(),
    financiamiento: getFinanciamientoTemplate(),
    seguro: getSeguroTemplate(),
    "conoce-cliente": getKYCTemplate(),
    "inspeccion-vehiculo": getInspeccionTemplate(),
    "descargo-vehiculo": getDescargoTemplate(),
    "reporte-venta": getReporteTemplate(),
    "placa-provisional": getPlacaTemplate(),
    "recibo-pago": getReciboTemplate(),
    custom: "",
  }

  return templates[type] || ""
}

function getCotizacionTemplate(): string {
  return `
    <div class="header">
      <div class="logo">
        <img src="{{logoBase64}}" alt="{{companyName}}" style="max-height: 80px;">
      </div>
      <div class="company-info">
        <div class="company-name">{{companyName}}</div>
        <div class="company-details">
          {{companyAddress}}<br>
          Tel: {{companyPhone}}
        </div>
      </div>
    </div>
    
    <div class="title">COTIZACIÓN</div>
    
    <div class="field-row" style="margin-bottom: 20px;">
      <div class="field">
        <div class="field-label">Fecha</div>
        <div class="field-value">{{fecha}}</div>
      </div>
      <div class="field">
        <div class="field-label">No. Cotización</div>
        <div class="field-value">{{numero}}</div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">INFORMACIÓN DEL CLIENTE</div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Nombre Completo</div>
          <div class="field-value">{{nombreCliente}}</div>
        </div>
        <div class="field">
          <div class="field-label">Cédula</div>
          <div class="field-value">{{cedula}}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Dirección</div>
          <div class="field-value">{{direccion}}</div>
        </div>
        <div class="field">
          <div class="field-label">Teléfono</div>
          <div class="field-value">{{telefono}}</div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">VEHÍCULO</div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Marca</div>
          <div class="field-value">{{marcaVehiculo}}</div>
        </div>
        <div class="field">
          <div class="field-label">Modelo</div>
          <div class="field-value">{{modeloVehiculo}}</div>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Año</div>
          <div class="field-value">{{anoVehiculo}}</div>
        </div>
        <div class="field">
          <div class="field-label">Color</div>
          <div class="field-value">{{colorVehiculo}}</div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">PRECIO Y CONDICIONES</div>
      <table>
        <tr>
          <th>Concepto</th>
          <th style="text-align: right;">Monto</th>
        </tr>
        <tr>
          <td>Precio Venta (DOP)</td>
          <td style="text-align: right; font-weight: bold;">{{ventaPesos}}</td>
        </tr>
        <tr>
          <td>Precio Venta (USD)</td>
          <td style="text-align: right; font-weight: bold;">{{ventaDolares}}</td>
        </tr>
      </table>
    </div>
    
    <div class="signature-section">
      <div class="signature-box">
        <div class="signature-label">Ejecutivo de Ventas</div>
        <div class="signature-line"></div>
        <div>{{companyName}}</div>
      </div>
      <div class="signature-box">
        <div class="signature-label">Cliente</div>
        <div class="signature-line"></div>
        <div>{{nombreCliente}}</div>
      </div>
    </div>
    
    <div class="footer">
      Esta cotización tiene una validez de 7 días a partir de la fecha de emisión.
    </div>
  `
}

function getConduceTemplate(): string {
  return `
    <div class="header">
      <div class="logo">
        <img src="{{logoBase64}}" alt="{{companyName}}" style="max-height: 80px;">
      </div>
      <div class="company-info">
        <div class="company-name">{{companyName}}</div>
        <div class="company-details">
          {{companyAddress}}<br>
          Tel: {{companyPhone}}
        </div>
      </div>
    </div>
    
    <div class="title">CONDUCE</div>
    <div style="text-align: center; margin-bottom: 20px;">
      <strong>SALIDA / ENTREGA</strong>
    </div>
    
    <div class="field-row" style="margin-bottom: 20px;">
      <div class="field">
        <div class="field-label">Número</div>
        <div class="field-value">{{numero}}</div>
      </div>
      <div class="field">
        <div class="field-label">Fecha</div>
        <div class="field-value">{{fecha}}</div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">DATOS DEL CLIENTE</div>
      <div class="field">
        <div class="field-label">Nombre</div>
        <div class="field-value">{{nombreCliente}}</div>
      </div>
      <div class="field-row">
        <div class="field">
          <div class="field-label">Dirección</div>
          <div class="field-value">{{direccion}}</div>
        </div>
        <div class="field">
          <div class="field-label">Teléfono</div>
          <div class="field-value">{{telefono}}</div>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">DATOS DEL VEHÍCULO</div>
      <table>
        <tr>
          <th>Tipo</th>
          <td colspan="3">Automóvil</td>
        </tr>
        <tr>
          <th>Marca</th>
          <td>{{marcaVehiculo}}</td>
          <th>Modelo</th>
          <td>{{modeloVehiculo}}</td>
        </tr>
        <tr>
          <th>Año</th>
          <td>{{anoVehiculo}}</td>
          <th>Color</th>
          <td>{{colorVehiculo}}</td>
        </tr>
        <tr>
          <th>Condición</th>
          <td colspan="3">Usado</td>
        </tr>
      </table>
    </div>
    
    <div class="section">
      <div class="section-title">OPCIONES INDICATIVAS DE CONDICIÓN DEL VEHÍCULO</div>
      <table>
        <tr>
          <th style="width: 50%;">Descripción</th>
          <th style="text-align: center;">SI</th>
          <th style="text-align: center;">NO</th>
          <th style="width: 50%;">Descripción</th>
          <th style="text-align: center;">SI</th>
          <th style="text-align: center;">NO</th>
        </tr>
        <tr>
          <td>Llave Encendido</td>
          <td style="text-align: center;">[ ]</td>
          <td style="text-align: center;">[ ]</td>
          <td>Retrovisores</td>
          <td style="text-align: center;">[ ]</td>
          <td style="text-align: center;">[ ]</td>
        </tr>
        <tr>
          <td>Cargador USB</td>
          <td style="text-align: center;">[ ]</td>
          <td style="text-align: center;">[ ]</td>
          <td>Rack Teléfono</td>
          <td style="text-align: center;">[ ]</td>
          <td style="text-align: center;">[ ]</td>
        </tr>
      </table>
    </div>
    
    <div class="section" style="margin-top: 30px;">
      <div class="field-label">Comentario:</div>
      <div class="field-value" style="min-height: 80px;"></div>
    </div>
    
    <div class="signature-section">
      <div class="signature-box">
        <div class="signature-label">Realizado por</div>
        <div class="signature-line"></div>
      </div>
      <div class="signature-box">
        <div class="signature-label">Recibido por</div>
        <div class="signature-line"></div>
      </div>
    </div>
  `
}

function getContratoTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getFinanciamientoTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getSeguroTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getKYCTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getInspeccionTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getDescargoTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getReporteTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getPlacaTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}

function getReciboTemplate(): string {
  return getCotizacionTemplate() // Placeholder
}
