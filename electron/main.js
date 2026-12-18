const {app, BrowserWindow, ipcMain} = require('electron')
const path = require('node:path')
const { save , listAll } = require('../app/controllers/app.controller')
const log = require('../app/tools/logger')
const { response } = require('express')

ipcMain.handle('save:contrib', async (_event, objectMap) => {
    try {
        const resp = await save(objectMap)

        if (resp !== true) {
            return {
                ok: false,
                error: resp
            }
        }

        return {
            ok: true,
            data: resp
        }

    } catch (error) {
        log.error(`Error Main {event: save:contrib} => ${error}`)
        return {
            ok: false,
            message: `Error al intentar guardar los datos`
        }
    }
})

ipcMain.handle('list:contribs', async (_event) => {
    try {
        return {
            ok: true,
            data: await listAll()
        }
    } catch (error) {
        log.error(`Error Main {event: list:contribs} => ${error}`)
        return {
            ok: false,
            message: `No se han podido listar las contribuciones`
        }
    }
})

function renderAppWindow() {
    const window = new BrowserWindow({
        width: 1024,
        height: 750,
        minHeight:600,
        minWidth:800,
        title: 'Charger',
        webPreferences: {
            preload: path.join(__dirname, './preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
        }
    })
    window.loadFile(path.join(__dirname, './../src', 'index.html'))
}


app.whenReady().then(() => {
    renderAppWindow()

    app.on('activate', () => BrowserWindow.getAllWindows().length === 0 
        ? renderAppWindow() 
        : null )
})

app.on('window-all-closed', () => process.platfor !== 'darwin'  ? app.quit() : null)
