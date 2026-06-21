const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("cainDesktop", {
    openPet: () => ipcRenderer.invoke("pet:open")
});
