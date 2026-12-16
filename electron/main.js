const {app, BrowserWindow, ipcMain} = require('electron')
const { Admin } = require('mongodb')
const path = require('node:path')
const { saveContribution } = require('../app/models/app.repository')

ipcMain.handle('create:contribution', async (_event, objectMap) => {
    try {
        const response = await saveContribution(objectMap)
        return {
            ok: true,
            data: response
        }
    } catch (error) {
        return {
            ok: false,
            message: `Error al intentar guardar los datos`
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
