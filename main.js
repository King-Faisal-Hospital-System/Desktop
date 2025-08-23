import { app, BrowserWindow } from 'electron';
import { join } from 'path';
import { fileURLToPath } from 'url';

// Emulate __dirname and __filename in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, '..');

process.env.APP_ROOT = join(__dirname, '.');
const VITE_DEV_SERVER_URL = 'http://localhost:5173'
const RENDERER_DIST = join(process.env.APP_ROOT, 'dist');
const VITE_PUBLIC = VITE_DEV_SERVER_URL ? join(process.env.APP_ROOT, 'public') : RENDERER_DIST;

let win = null;

function createWindow() {
  win = new BrowserWindow({
    icon: join(VITE_PUBLIC, 'favicon.ico'), // Ensure you have an icon file
    webPreferences: {
      // preload: join(__dirname, 'preload.js'), // Optional: Ensure preload.js exists if used
      contextIsolation: true,
      nodeIntegration: false, // Security best practice
    },
  });

  // Load Vite dev server in development or built files in production
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(join(process.env.APP_ROOT, 'index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
  win = null;
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});