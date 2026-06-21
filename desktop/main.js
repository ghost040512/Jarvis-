const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");

let mainWindow;
let petWindow;

function createMainWindow() {
    mainWindow = new BrowserWindow({
        width: 1120,
        height: 760,
        minWidth: 860,
        minHeight: 640,
        backgroundColor: "#12051f",
        title: "Cain Agent",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.loadFile(path.join(__dirname, "..", "index.html"));
}

function createPetWindow() {
    if (petWindow && !petWindow.isDestroyed()) {
        petWindow.focus();
        return;
    }

    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    petWindow = new BrowserWindow({
        width: 280,
        height: 340,
        x: Math.max(20, width - 330),
        y: Math.max(20, height - 390),
        frame: false,
        transparent: true,
        resizable: false,
        alwaysOnTop: true,
        skipTaskbar: false,
        title: "Cain Desktop Pet",
        webPreferences: {
            preload: path.join(__dirname, "pet-preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    petWindow.loadFile(path.join(__dirname, "..", "pet.html"));
}

app.whenReady().then(() => {
    createMainWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("pet:open", () => createPetWindow());
ipcMain.handle("pet:close", () => {
    if (petWindow && !petWindow.isDestroyed()) petWindow.close();
});
ipcMain.handle("pet:set-click-through", (_event, enabled) => {
    if (!petWindow || petWindow.isDestroyed()) return;
    petWindow.setIgnoreMouseEvents(Boolean(enabled), { forward: true });
});
