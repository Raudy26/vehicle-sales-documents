const { app, BrowserWindow, ipcMain, dialog } = require("electron")
const path = require("path")
const fs = require("fs")

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
    icon: path.join(__dirname, "../build/icon.ico"),
    title: "AutoGO - Sistema de Documentos Vehiculares",
    autoHideMenuBar: false,
    backgroundColor: "#ffffff",
  })

  // En desarrollo carga desde localhost, en producción desde archivos
  const isDev = !app.isPackaged

  if (isDev) {
    mainWindow.loadURL("http://localhost:3000")
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, "../.next/server/pages/index.html")).catch(() => {
      // Fallback: intentar cargar el archivo estático
      mainWindow.loadFile(path.join(__dirname, "../out/index.html"))
    })
  }

  mainWindow.on("closed", () => {
    mainWindow = null
  })
}

// Cuando Electron está listo
app.whenReady().then(() => {
  createWindow()

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// Cerrar cuando todas las ventanas estén cerradas (excepto en macOS)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit()
  }
})

// IPC Handlers para funcionalidades del sistema de archivos

// Guardar backup
ipcMain.handle("save-backup", async (event, data) => {
  try {
    const { filePath } = await dialog.showSaveDialog({
      title: "Guardar Backup",
      defaultPath: `backup-autogo-${new Date().toISOString().split("T")[0]}.json`,
      filters: [
        { name: "JSON Files", extensions: ["json"] },
        { name: "All Files", extensions: ["*"] },
      ],
    })

    if (filePath) {
      fs.writeFileSync(filePath, data, "utf-8")
      return { success: true, path: filePath }
    }
    return { success: false, cancelled: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

// Cargar backup
ipcMain.handle("load-backup", async (event) => {
  try {
    const { filePaths } = await dialog.showOpenDialog({
      title: "Cargar Backup",
      filters: [
        { name: "JSON Files", extensions: ["json"] },
        { name: "All Files", extensions: ["*"] },
      ],
      properties: ["openFile"],
    })

    if (filePaths && filePaths.length > 0) {
      const data = fs.readFileSync(filePaths[0], "utf-8")
      return { success: true, data }
    }
    return { success: false, cancelled: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

// Guardar imagen del logo
ipcMain.handle("save-logo", async (event, base64Data) => {
  try {
    const userDataPath = app.getPath("userData")
    const logoPath = path.join(userDataPath, "company-logo.txt")
    fs.writeFileSync(logoPath, base64Data, "utf-8")
    return { success: true, path: logoPath }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

// Cargar imagen del logo
ipcMain.handle("load-logo", async (event) => {
  try {
    const userDataPath = app.getPath("userData")
    const logoPath = path.join(userDataPath, "company-logo.txt")

    if (fs.existsSync(logoPath)) {
      const data = fs.readFileSync(logoPath, "utf-8")
      return { success: true, data }
    }
    return { success: false, notFound: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})

// Seleccionar imagen
ipcMain.handle("select-image", async (event) => {
  try {
    const { filePaths } = await dialog.showOpenDialog({
      title: "Seleccionar Logo",
      filters: [{ name: "Images", extensions: ["jpg", "jpeg", "png", "gif", "bmp", "svg"] }],
      properties: ["openFile"],
    })

    if (filePaths && filePaths.length > 0) {
      const imageBuffer = fs.readFileSync(filePaths[0])
      const base64 = imageBuffer.toString("base64")
      const ext = path.extname(filePaths[0]).substring(1)
      const mimeType = `image/${ext}`
      return { success: true, data: `data:${mimeType};base64,${base64}` }
    }
    return { success: false, cancelled: true }
  } catch (error) {
    return { success: false, error: error.message }
  }
})
