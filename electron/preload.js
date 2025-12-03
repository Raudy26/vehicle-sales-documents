const { contextBridge, ipcRenderer } = require("electron")

// Exponer APIs seguras al renderer process
contextBridge.exposeInMainWorld("electronAPI", {
  // Backup functions
  saveBackup: (data) => ipcRenderer.invoke("save-backup", data),
  loadBackup: () => ipcRenderer.invoke("load-backup"),

  // Logo functions
  saveLogo: (base64Data) => ipcRenderer.invoke("save-logo", base64Data),
  loadLogo: () => ipcRenderer.invoke("load-logo"),
  selectImage: () => ipcRenderer.invoke("select-image"),

  // Verificar si estamos en Electron
  isElectron: true,
})
