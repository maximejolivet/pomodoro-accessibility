const { ipcMain, Notification } = require('electron');

/** Vérifie les échéances une fois par seconde : assez précis pour un décompte, sans coût. */
const TICK_MS = 1000;

// Son système macOS (/System/Library/Sounds) : la fin de session se distingue des jalons
const END_SOUND = 'Glass';
const MILESTONE_SOUND = 'Ping';

let sessionAlerts = [];
let timer = null;
/** Une notification sans référence peut être ramassée avant son clic : on les garde ici. */
const shown = new Set();

let openWindow = () => null;
let mainWindow = () => null;

function focusApp() {
  const existing = mainWindow();
  if (existing && !existing.webContents.isLoading()) {
    if (existing.isMinimized()) existing.restore();
    existing.show();
    existing.focus();
    return;
  }
  // Fenêtre fermée ou en cours de chargement : on la rouvre
  const win = existing ?? openWindow();
  if (win) {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  }
}

function show({ title, body, withSound, sound }) {
  if (!Notification.isSupported()) return;
  const notification = new Notification({
    title,
    body,
    silent: !withSound,
    sound: withSound ? sound : undefined,
  });
  const release = () => shown.delete(notification);
  notification.on('click', () => {
    focusApp();
    release();
  });
  notification.on('close', release);
  shown.add(notification);
  notification.show();
}

function tick() {
  const now = Date.now();

  sessionAlerts = sessionAlerts.filter((alert) => {
    if (alert.at > now) return true;
    show(alert);
    return false;
  });
}

function sound(id) {
  return id === 'end' ? END_SOUND : MILESTONE_SOUND;
}

/**
 * Notifications de session (jalons, fin), planifiées dans le process principal : elles partent
 * même quand la fenêtre est cachée, tant que l'app tourne.
 * `openWindow` ouvre ou ramène la fenêtre ; `getWindow` renvoie la fenêtre existante.
 */
function init({ openWindow: open, getWindow }) {
  openWindow = open;
  mainWindow = getWindow;

  ipcMain.handle('notif:schedule', (_event, alerts, withSound) => {
    const now = Date.now();
    sessionAlerts = alerts
      .filter((a) => a.at > now)
      .map((a) => ({
        title: a.title,
        body: a.body,
        at: a.at,
        withSound,
        sound: sound(a.sound),
      }));
  });

  ipcMain.handle('notif:cancelAll', () => {
    sessionAlerts = [];
  });

  timer = setInterval(tick, TICK_MS);
}

function stop() {
  clearInterval(timer);
}

module.exports = { init, stop, focusApp };
