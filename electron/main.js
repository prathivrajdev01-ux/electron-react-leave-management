const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
require("./ipc/employee.ipc");
require("./ipc/record.ipc");
function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadURL("http://localhost:5173");
  win.webContents.openDevTools();

}

ipcMain.on("toMain", (event, message) => {
  console.log("Message from React:", message);
  event.reply("fromMain", "Hello React! Message received");
});

app.whenReady().then(()=>{
  createWindow();
});