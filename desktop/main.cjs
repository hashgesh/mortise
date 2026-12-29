const { app, BrowserWindow, ipcMain, nativeTheme, net, protocol, screen, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { setMenu } = require('./menu.cjs');
const themeFiles = require('./themes.cjs');

const root = path.join(__dirname, '..', 'dist');

// file:// blocks loading modules and workers, so the interface is served from its own protocol.
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

const bases = ['system', 'light', 'dark'];

const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
let settings = { locale: 'tr', theme: 'system', base: 'system' };
const save = (change) => {
  settings = { ...settings, ...change };
  try { fs.writeFileSync(settingsFile(), JSON.stringify(settings)); } catch { /* the app keeps working if settings cannot be saved */ }
};

function prepareThemes() {
  try { themeFiles.prepare(); } catch (e) { console.error('Could not prepare the theme folder:', e.message); }
}

/** The saved position is ignored if it is on a display that is no longer connected. */
function windowBounds() {
  const b = settings.bounds;
  const visible = b && screen.getAllDisplays().some(({ workArea: w }) =>
    b.x < w.x + w.width - 100 && b.x + b.width > w.x + 100 && b.y >= w.y - 10 && b.y < w.y + w.height - 100);
  return visible ? b : { width: 1360, height: 860 };
}

function createWindow() {
  const win = new BrowserWindow({
    ...windowBounds(), minWidth: 880, minHeight: 560, show: false, title: 'Mortise',
    backgroundColor: settings.background ?? (nativeTheme.shouldUseDarkColors ? '#1c1d22' : '#ffffff'),
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.cjs') },
  });
  if (settings.maximized) win.maximize();
  win.once('ready-to-show', () => win.show());
  win.on('close', () => save({ bounds: win.getNormalBounds(), maximized: win.isMaximized() }));
  let fileThemes = [];
  const openThemeFolder = () => { prepareThemes(); shell.openPath(themeFiles.folder); };
  const updateMenu = () => setMenu(win, settings, fileThemes, openThemeFolder);
  updateMenu();
  const onSettings = (event, { locale, theme, base, background } = {}) => {
    if (event.sender !== win.webContents) return;
    if (['tr', 'en'].includes(locale)) save({ locale });
    if (typeof theme === 'string' && bases.includes(base)) {
      save({ theme, base, background: /^#[0-9a-f]{6}$/.test(background) ? background : undefined });
      nativeTheme.themeSource = base;
    }
    updateMenu();
  };
  const sendThemes = () => { if (!win.isDestroyed()) win.webContents.send('themes', themeFiles.read()); };
  const handlers = {
    settings: onSettings,
    'themes:read': sendThemes,
    'themes:open': openThemeFolder,
    'themes:list': (_event, list) => {
      fileThemes = list.map(({ id, name }) => ({ id: String(id), name: String(name) }));
      updateMenu();
    },
  };
  for (const [channel, handler] of Object.entries(handlers)) ipcMain.on(channel, handler);
  const stopWatching = themeFiles.watch(sendThemes);
  win.on('closed', () => {
    stopWatching();
    for (const [channel, handler] of Object.entries(handlers)) ipcMain.removeListener(channel, handler);
  });
  const openOutside = (url) => { if (url.startsWith('https://')) shell.openExternal(url); };
  win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('app://mortise/')) { event.preventDefault(); openOutside(url); }
  });
  win.loadURL('app://mortise/index.html');
}

app.whenReady().then(() => {
  protocol.handle('app', (request) => {
    const file = path.join(root, decodeURIComponent(new URL(request.url).pathname));
    if (!file.startsWith(root + path.sep)) return new Response('Yasak', { status: 403 });
    return net.fetch(pathToFileURL(file).toString());
  });
  try { settings = { ...settings, ...JSON.parse(fs.readFileSync(settingsFile(), 'utf8')) }; } catch { /* first launch */ }
  nativeTheme.themeSource = bases.includes(settings.base) ? settings.base : 'system';
  prepareThemes();
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
