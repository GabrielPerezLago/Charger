const {app, BrowserWindow} = require('electron')
const { Admin } = require('mongodb')
const path = require('node:path')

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
