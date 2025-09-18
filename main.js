const { app, BrowserWindow, globalShortcut, Menu, MenuItem } = require("electron")

try {
    require('electron-reloader')(module)
} catch (_) {}


global.sharedObject = {
    someProperty: 'default value'
}

console.log('hello from Electron!')

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            devTools: true // 允许手动开启 DevTools
        }
    })

    win.loadFile("index.html")

    // 创建右键菜单
    const contextMenu = new Menu()
    contextMenu.append(new MenuItem({
        label: '检查',
        click: () => win.webContents.toggleDevTools()
    }))

    // 绑定右键菜单事件
    win.webContents.on('context-menu', (e) => {
        contextMenu.popup({ window: win })
    })
}

app.whenReady().then(() => {
    createWindow()

    // 注册 CTRL+Shift+R 快捷键（刷新）
    globalShortcut.register('CommandOrControl+Shift+R', () => {
        const focusedWindow = BrowserWindow.getFocusedWindow()
        if (focusedWindow) {
            focusedWindow.reload()
            console.log('Window reloaded via shortcut') // 调试日志
        } else {
            console.log('No focused window to reload') // 调试日志
        }
    })

    // Clean up shortcuts on app quit
    app.on('will-quit', () => {
        globalShortcut.unregister('F12')
        globalShortcut.unregister('Ctrl+Shift+I')
    })
})

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit()
    }
})


