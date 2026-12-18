const { contextBridge, ipcRenderer } = require('electron');

// Seules ces fonctions passent du renderer au process principal : pas d'accès direct à Node
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  notifications: {
    schedule: (alerts, withSound) =>
      ipcRenderer.invoke('notif:schedule', alerts, withSound),
    cancelAll: () => ipcRenderer.invoke('notif:cancelAll'),
    onAppState: (callback) => {
      ipcRenderer.on('app:state', (_event, isActive) => callback(isActive));
    },
  },
});
