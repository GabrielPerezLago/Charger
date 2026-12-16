const { contextBridge, ipcRenderer } = require('electron')


contextBridge
    .exposeInMainWorld('appInfo', {
        platform: process.platform
    })

contextBridge
    .exposeInMainWorld('api', {
        save: (obj_data) => ipcRenderer.invoke('save:contrib', obj_data),
        list: () => ipcRenderer.invoke('list:contribs')
    }) 