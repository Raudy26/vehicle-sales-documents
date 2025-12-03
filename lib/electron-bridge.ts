// Bridge para comunicación con Electron

interface ElectronAPI {
  saveBackup: (data: string) => Promise<{ success: boolean; path?: string; error?: string; cancelled?: boolean }>
  loadBackup: () => Promise<{ success: boolean; data?: string; error?: string; cancelled?: boolean }>
  saveLogo: (base64Data: string) => Promise<{ success: boolean; path?: string; error?: string }>
  loadLogo: () => Promise<{ success: boolean; data?: string; error?: string; notFound?: boolean }>
  selectImage: () => Promise<{ success: boolean; data?: string; error?: string; cancelled?: boolean }>
  isElectron: boolean
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI
  }
}

export const isElectron = (): boolean => {
  return typeof window !== "undefined" && window.electronAPI?.isElectron === true
}

export const saveBackupToFile = async (data: string): Promise<{ success: boolean; path?: string; error?: string }> => {
  if (!isElectron()) {
    // Fallback para navegador: descargar como archivo
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `backup-autogo-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    return { success: true }
  }

  return window.electronAPI!.saveBackup(data)
}

export const loadBackupFromFile = async (): Promise<{ success: boolean; data?: string; error?: string }> => {
  if (!isElectron()) {
    // Fallback para navegador: input file
    return new Promise((resolve) => {
      const input = document.createElement("input")
      input.type = "file"
      input.accept = "application/json"
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          const reader = new FileReader()
          reader.onload = (event) => {
            resolve({ success: true, data: event.target?.result as string })
          }
          reader.onerror = () => {
            resolve({ success: false, error: "Error al leer el archivo" })
          }
          reader.readAsText(file)
        } else {
          resolve({ success: false, error: "No se seleccionó archivo" })
        }
      }
      input.click()
    })
  }

  return window.electronAPI!.loadBackup()
}

export const saveLogoToElectron = async (base64Data: string): Promise<{ success: boolean; error?: string }> => {
  if (!isElectron()) {
    // En navegador, usar localStorage
    try {
      localStorage.setItem("company-logo", base64Data)
      return { success: true }
    } catch (error) {
      return { success: false, error: "Error al guardar logo" }
    }
  }

  return window.electronAPI!.saveLogo(base64Data)
}

export const loadLogoFromElectron = async (): Promise<{ success: boolean; data?: string; error?: string }> => {
  if (!isElectron()) {
    // En navegador, usar localStorage
    try {
      const data = localStorage.getItem("company-logo")
      if (data) {
        return { success: true, data }
      }
      return { success: false, error: "No hay logo guardado" }
    } catch (error) {
      return { success: false, error: "Error al cargar logo" }
    }
  }

  return window.electronAPI!.loadLogo()
}

export const selectImageFile = async (): Promise<{ success: boolean; data?: string; error?: string }> => {
  if (!isElectron()) {
    // Fallback para navegador
    return new Promise((resolve) => {
      const input = document.createElement("input")
      input.type = "file"
      input.accept = "image/*"
      input.onchange = (e) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          const reader = new FileReader()
          reader.onload = (event) => {
            resolve({ success: true, data: event.target?.result as string })
          }
          reader.onerror = () => {
            resolve({ success: false, error: "Error al leer la imagen" })
          }
          reader.readAsDataURL(file)
        } else {
          resolve({ success: false, error: "No se seleccionó imagen" })
        }
      }
      input.click()
    })
  }

  return window.electronAPI!.selectImage()
}
