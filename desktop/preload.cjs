const { contextBridge, ipcRenderer } = require('electron');

const subscribe = (channel, run) => {
  const listener = (_event, value) => run(value);
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
};

contextBridge.exposeInMainWorld('desktop', {
  onCommand: (run) => subscribe('command', run),
  onThemes: (run) => {
    const stop = subscribe('themes', run);
    ipcRenderer.send('themes:read');
    return stop;
  },
  openThemeFolder: () => ipcRenderer.send('themes:open'),
  setThemeList: (list) => ipcRenderer.send('themes:list', list),
  setLocale: (locale) => ipcRenderer.send('settings', { locale }),
  setTheme: (theme) => ipcRenderer.send('settings', theme),
});
