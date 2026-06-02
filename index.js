const { app, BrowserWindow } = require("electron")

const createWindow = () => {
    const window = new BrowserWindow({
        width: 800,
        height: 500,
        title: "Vector",
        frame: false
    })
    window.blur
    window.loadFile("index.html")
}

app.whenReady().then(() => {
    createWindow()
})

app.on("window-all-closed", () => {
    app.quit()
})