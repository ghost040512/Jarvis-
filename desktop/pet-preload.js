const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("cainPet", {
    closePet: () => ipcRenderer.invoke("pet:close"),
    setClickThrough: (enabled) => ipcRenderer.invoke("pet:set-click-through", enabled)
});
