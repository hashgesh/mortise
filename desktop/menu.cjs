const { app, Menu } = require('electron');

const text = {
  tr: {
    file: 'Dosya', quit: 'Çıkış', edit: 'Düzen', undo: 'Geri al', redo: 'Yinele', cut: 'Kes', copy: 'Kopyala', paste: 'Yapıştır', selectAll: 'Tümünü seç',
    view: 'Görünüm', sidebar: 'Konu listesi', theme: 'Tema', system: 'Sistemle aynı', light: 'Açık', dark: 'Koyu', sepia: 'Sepya', contrast: 'Yüksek kontrast', themeFolder: 'Tema klasörünü aç', language: 'Arayüz dili',
    zoomIn: 'Yakınlaştır', zoomOut: 'Uzaklaştır', zoomReset: 'Gerçek boyut', fullscreen: 'Tam ekran',
    go: 'Git', search: 'Konu ara', prev: 'Önceki konu', next: 'Sonraki konu', lesson: 'Anlatım', example: 'Örnek', code: 'Kod', quiz: 'Quiz', practice: 'Egzersiz', evaluate: 'Değerlendir',
  },
  en: {
    file: 'File', quit: 'Quit', edit: 'Edit', undo: 'Undo', redo: 'Redo', cut: 'Cut', copy: 'Copy', paste: 'Paste', selectAll: 'Select all',
    view: 'View', sidebar: 'Topic list', theme: 'Theme', system: 'Match system', light: 'Light', dark: 'Dark', sepia: 'Sepia', contrast: 'High contrast', themeFolder: 'Open theme folder', language: 'Interface language',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomReset: 'Actual size', fullscreen: 'Full screen',
    go: 'Go', search: 'Find topic', prev: 'Previous topic', next: 'Next topic', lesson: 'Lesson', example: 'Example', code: 'Code', quiz: 'Quiz', practice: 'Exercise', evaluate: 'Evaluate',
  },
};

exports.setMenu = (win, settings, fileThemes, openThemeFolder) => {
  const t = text[settings.locale] ?? text.tr;
  const item = (label, command, accelerator) => ({ label, accelerator, click: () => win.webContents.send('command', command) });
  const theme = (value, label = t[value]) => ({ ...item(label, `theme:${value}`), type: 'radio', checked: settings.theme === value });
  const locale = (label, value) => ({ ...item(label, `locale:${value}`), type: 'radio', checked: settings.locale === value });
  const separator = { type: 'separator' };
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : [{ label: t.file, submenu: [{ label: t.quit, accelerator: 'Ctrl+Q', click: () => app.quit() }] }]),
    { label: t.edit, submenu: [
      { role: 'undo', label: t.undo }, { role: 'redo', label: t.redo }, separator,
      { role: 'cut', label: t.cut }, { role: 'copy', label: t.copy }, { role: 'paste', label: t.paste }, { role: 'selectAll', label: t.selectAll },
    ] },
    { label: t.view, submenu: [
      item(t.sidebar, 'sidebar', 'CmdOrCtrl+B'), separator,
      { label: t.theme, submenu: [
        ...['system', 'light', 'dark', 'sepia', 'contrast'].map((id) => theme(id)), separator,
        ...fileThemes.map(({ id, name }) => theme(id, name.replaceAll('&', '&&'))), separator,
        { label: t.themeFolder, click: openThemeFolder },
      ] },
      { label: t.language, submenu: [locale('Türkçe', 'tr'), locale('English', 'en')] }, separator,
      { role: 'zoomIn', label: t.zoomIn }, { role: 'zoomOut', label: t.zoomOut }, { role: 'resetZoom', label: t.zoomReset }, separator,
      { role: 'togglefullscreen', label: t.fullscreen },
    ] },
    { label: t.go, submenu: [
      item(t.search, 'search', 'CmdOrCtrl+K'), separator,
      item(t.lesson, 'tab:ders', 'CmdOrCtrl+1'), item(t.example, 'tab:ornek', 'CmdOrCtrl+2'), item(t.code, 'tab:kod', 'CmdOrCtrl+3'), item(t.quiz, 'tab:quiz', 'CmdOrCtrl+4'), item(t.practice, 'tab:uygula', 'CmdOrCtrl+5'), separator,
      item(t.prev, 'prev', 'CmdOrCtrl+PageUp'), item(t.next, 'next', 'CmdOrCtrl+PageDown'), separator,
      item(t.evaluate, 'evaluate', 'F5'),
    ] },
  ]));
};
