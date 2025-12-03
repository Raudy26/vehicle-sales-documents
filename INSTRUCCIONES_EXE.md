# Instrucciones para Empaquetar como Aplicación de Escritorio (.exe)

## Opción 1: Usando Electron (Recomendado para Windows)

### Paso 1: Instalar dependencias de Electron

\`\`\`bash
npm install --save-dev electron electron-builder concurrently wait-on
\`\`\`

### Paso 2: Crear archivo electron/main.js

Crea una carpeta `electron` en la raíz del proyecto y dentro crea `main.js`:

\`\`\`javascript
const { app, BrowserWindow } = require('electron')
const path = require('path')
const isDev = process.env.NODE_ENV === 'development'

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    icon: path.join(__dirname, '../public/icon.png')
  })

  if (isDev) {
    win.loadURL('http://localhost:3000')
    win.webContents.openDevTools()
  } else {
    win.loadFile(path.join(__dirname, '../out/index.html'))
  }
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
\`\`\`

### Paso 3: Actualizar package.json

Agrega estos scripts y configuración:

\`\`\`json
{
  "main": "electron/main.js",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "export": "next build && next export",
    "electron": "electron .",
    "electron-dev": "concurrently \"npm run dev\" \"wait-on http://localhost:3000 && electron .\"",
    "electron-build": "npm run export && electron-builder",
    "dist": "npm run export && electron-builder --win"
  },
  "build": {
    "appId": "com.autogo.documentos",
    "productName": "Sistema de Documentos Vehiculares",
    "directories": {
      "output": "dist"
    },
    "files": [
      "out/**/*",
      "electron/**/*",
      "package.json"
    ],
    "win": {
      "target": ["nsis"],
      "icon": "public/icon.ico"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true
    }
  }
}
\`\`\`

### Paso 4: Actualizar next.config.mjs

\`\`\`javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

export default nextConfig
\`\`\`

### Paso 5: Crear icono de la aplicación

1. Crea un icono en `public/icon.png` (256x256 px)
2. Convierte a .ico usando una herramienta online o:
   \`\`\`bash
   npm install -g png2icons
   png2icons public/icon.png public/icon.ico
   \`\`\`

### Paso 6: Construir el .exe

\`\`\`bash
# Para desarrollo con hot reload
npm run electron-dev

# Para crear el ejecutable final
npm run dist
\`\`\`

El archivo .exe estará en la carpeta `dist/`.

---

## Opción 2: Usando Tauri (Más ligero, Rust)

### Paso 1: Instalar Rust y dependencias

1. Instala Rust desde https://rustup.rs/
2. Instala dependencias:

\`\`\`bash
npm install --save-dev @tauri-apps/cli
\`\`\`

### Paso 2: Inicializar Tauri

\`\`\`bash
npx tauri init
\`\`\`

Responde las preguntas:
- App name: Sistema de Documentos Vehiculares
- Window title: Sistema de Documentos
- Web assets location: ../out
- Dev server URL: http://localhost:3000
- Dev server command: npm run dev
- Build command: npm run build && npm run export

### Paso 3: Actualizar tauri.conf.json

\`\`\`json
{
  "build": {
    "beforeBuildCommand": "npm run export",
    "beforeDevCommand": "npm run dev",
    "devPath": "http://localhost:3000",
    "distDir": "../out"
  },
  "package": {
    "productName": "Sistema Documentos Vehiculares",
    "version": "1.0.0"
  },
  "tauri": {
    "bundle": {
      "identifier": "com.autogo.documentos",
      "icon": [
        "icons/icon.png"
      ],
      "targets": ["nsis"]
    }
  }
}
\`\`\`

### Paso 4: Construir

\`\`\`bash
npm run tauri build
\`\`\`

El .exe estará en `src-tauri/target/release/bundle/`.

---

## Recomendación Final

**Usa Electron** si:
- Necesitas mayor compatibilidad
- Tu aplicación ya usa muchas librerías de Node.js
- Prefieres una solución más madura

**Usa Tauri** si:
- Quieres un ejecutable más pequeño (3-5 MB vs 80-150 MB)
- Quieres mejor rendimiento
- Te sientes cómodo con Rust

---

## Configuración de Base de Datos Local

El sistema ya usa localStorage, que persiste automáticamente. Para backups:

1. Los usuarios pueden usar el botón "Exportar Backup" en la pestaña Backup
2. Los archivos .json se guardan donde el usuario elija
3. Para restaurar, usan "Importar Backup"

Todo funciona 100% local sin necesidad de servidor.
