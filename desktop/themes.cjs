const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const home = path.join(os.homedir(), '.mortise');
const folder = path.join(home, 'themes');

/** Creates the folder with an example theme if it is missing. Existing theme files are left alone. */
function prepare() {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'forest.json'), fs.readFileSync(path.join(__dirname, 'example-theme.json')));
  }
  fs.writeFileSync(path.join(home, 'theme.schema.json'), fs.readFileSync(path.join(__dirname, 'theme.schema.json')));
}

function read() {
  try {
    return fs.readdirSync(folder)
      .filter((file) => /\.json$/i.test(file) && !file.startsWith('.')).sort().slice(0, 100)
      .flatMap((file) => {
        try {
          const full = path.join(folder, file);
          const stat = fs.statSync(full);
          return stat.isFile() && stat.size < 64 * 1024 ? [{ file, text: fs.readFileSync(full, 'utf8') }] : [];
        } catch { return []; }
      });
  } catch { return []; }
}

/** Reports folder changes; bursts of events from editors are merged into one. */
function watch(onChange) {
  let timer;
  try {
    const watcher = fs.watch(folder, () => { clearTimeout(timer); timer = setTimeout(onChange, 150); });
    watcher.on('error', () => watcher.close());
    return () => { clearTimeout(timer); watcher.close(); };
  } catch { return () => {}; }
}

module.exports = { folder, prepare, read, watch };
