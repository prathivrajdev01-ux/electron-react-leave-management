const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
   sendMessage: (channel, data) => ipcRenderer.invoke(channel,data)
});