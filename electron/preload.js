const { contextBridge } = require('electron')
const { saveContribution, listAllContributions } = require('../app/models/app.repository')


contextBridge
    .exposeInMainWorld('appInfo', {
        platform: process.platform
    })

contextBridge
    .exposeInMainWorld('api', {
        save: (obj_data) => saveContribution(obj_data),
        list: () => listAllContributions()
    }) 