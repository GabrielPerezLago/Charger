const {app, BrowserWindow, ipcMain} = require('electron')
const { Admin } = require('mongodb')
const path = require('node:path')
const { saveContribution, listAllContributions } = require('../app/models/app.repository')

ipcMain.handle('save:contrib', async (_event, objectMap) => {
    try {
        const response = await saveContribution(objectMap)
        return {
            ok: true,
            data: response
        }
    } catch (error) {
        return {
            ok: false,
            message: `Error al intentar guardar los datos ${error}`
        }
    }
})

ipcMain.handle('list:contribs', async (_event) => {
    try {
        return {
            ok: true,
            data: await listAllContributions()
        }
    } catch (error) {
        return {
            ok: false,
            message: `No se han podido listar las contribuciones ${error}`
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
