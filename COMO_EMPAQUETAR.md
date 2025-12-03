# Guía Completa: Empaquetar AutoGO Documents como .exe

## Requisitos Previos

1. **Node.js instalado** (versión 18 o superior)
   - Descarga desde: https://nodejs.org/
   - Verifica con: `node --version`

2. **Git instalado** (opcional pero recomendado)
   - Descarga desde: https://git-scm.com/

## Pasos para Empaquetar

### 1. Preparar el Proyecto

Abre una terminal en la carpeta del proyecto y ejecuta:

\`\`\`bash
# Instalar todas las dependencias
npm install
\`\`\`

### 2. Crear el Ícono (Opcional)

Si quieres un ícono personalizado:

1. Crea una carpeta llamada `build` en la raíz del proyecto
2. Coloca tu ícono como `icon.ico` (formato .ico, tamaño 256x256)
3. Si no tienes un .ico, puedes usar un convertidor online:
   - https://convertio.co/es/png-ico/

### 3. Compilar la Aplicación Next.js

\`\`\`bash
npm run build
\`\`\`

Este comando compila toda la aplicación React/Next.js para producción.

### 4. Empaquetar como .exe para Windows

Ejecuta uno de estos comandos:

**Opción 1: Instalador + Portable**
\`\`\`bash
npm run electron:build:win
\`\`\`

**Opción 2: Solo crear estructura (para pruebas)**
\`\`\`bash
npm run pack
\`\`\`

### 5. Resultado

El proceso creará una carpeta `dist` con los siguientes archivos:

\`\`\`
dist/
├── AutoGO-Documents-Setup-1.0.0.exe    (Instalador NSIS)
└── AutoGO-Documents-Portable-1.0.0.exe (Versión portable)
\`\`\`

**Instalador (NSIS):**
- Permite instalación en el sistema
- Crea accesos directos en escritorio y menú inicio
- Se puede desinstalar desde el panel de control
- Tamaño: ~150-200 MB

**Portable:**
- No requiere instalación
- Se ejecuta directamente
- Puedes moverlo a cualquier carpeta o USB
- Tamaño: ~150-200 MB

## Probar Antes de Empaquetar

Antes de crear el .exe final, puedes probar en modo desarrollo:

\`\`\`bash
npm run electron:dev
\`\`\`

Esto abrirá la aplicación en Electron con recarga automática.

## Solución de Problemas

### Error: "electron-builder no encontrado"
\`\`\`bash
npm install --save-dev electron-builder
\`\`\`

### Error: "Cannot find module 'next'"
\`\`\`bash
npm install
\`\`\`

### El .exe es muy grande
Esto es normal. Electron incluye Chrome y Node.js completos.
Tamaños típicos: 150-250 MB

### No se ve el ícono
Asegúrate de que el archivo `build/icon.ico` exista y sea formato .ico válido.

## Distribución

Una vez generado el .exe:

1. **Instalador**: Comparte `AutoGO-Documents-Setup-1.0.0.exe`
   - Los usuarios lo ejecutan y siguen el asistente de instalación
   
2. **Portable**: Comparte `AutoGO-Documents-Portable-1.0.0.exe`
   - Los usuarios lo ejecutan directamente, sin instalación

## Actualizar Versión

Para cambiar la versión del programa, edita `package.json`:

\`\`\`json
{
  "version": "1.0.0"  // Cambia esto a "1.0.1", "2.0.0", etc.
}
\`\`\`

Luego vuelve a empaquetar con `npm run electron:build:win`

## Datos de Usuario

Los datos se guardan en:
- **Windows**: `C:\Users\[Usuario]\AppData\Roaming\autogo-documents\`
  - Documentos generados: localStorage del navegador interno
  - Logo de empresa: `company-logo.txt`
  - Backups: donde el usuario los guarde

## Comandos Rápidos

\`\`\`bash
# Instalar dependencias
npm install

# Desarrollo (con hot reload)
npm run electron:dev

# Compilar Next.js
npm run build

# Empaquetar .exe
npm run electron:build:win

# Crear estructura de prueba (sin comprimir)
npm run pack
\`\`\`

## Firmar el .exe (Opcional - Avanzado)

Para que Windows no muestre advertencias de "Publisher Unknown":

1. Necesitas un certificado de firma de código (Code Signing Certificate)
2. Cuesta aproximadamente $200-400 USD anuales
3. Se obtiene de proveedores como Sectigo, DigiCert, GlobalSign
4. Agrega a `package.json`:

\`\`\`json
"build": {
  "win": {
    "certificateFile": "cert.pfx",
    "certificatePassword": "tu-password"
  }
}
\`\`\`

Sin firma, Windows mostrará "Windows protected your PC" pero se puede ejecutar
haciendo clic en "More info" → "Run anyway"

## Soporte

Si tienes problemas:
1. Verifica que Node.js esté instalado: `node --version`
2. Borra `node_modules` y reinstala: `rm -rf node_modules && npm install`
3. Borra `.next` y recompila: `rm -rf .next && npm run build`
4. Revisa los logs en la terminal para ver el error específico
