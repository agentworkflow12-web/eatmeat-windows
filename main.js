const { app, BrowserWindow, shell } = require('electron');

const START_URL = 'https://meetneat-app.pages.dev/';
const OWN = ['meetneat-app.pages.dev', 'meetneat.pages.dev', 'meetneat-api.pages.dev'];

function isOwn(url) {
  try {
    const host = new URL(url).host;
    return OWN.some((own) => host === own || host.endsWith('.' + own));
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    minHeight: 620,
    backgroundColor: '#fbf6ee',
    autoHideMenuBar: true,
    title: 'Meet & Eat',
    icon: require('path').join(__dirname, 'build', 'icon.ico'),
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });

  win.loadURL(START_URL);

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!isOwn(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!isOwn(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
