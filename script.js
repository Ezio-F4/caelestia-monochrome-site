const desktop = document.querySelector("#caelestia-desktop");
const popover = document.querySelector("#sim-popover");
const windowLayer = document.querySelector("#sim-window-layer");
const previewDialog = document.querySelector("#preview-dialog");
const dialogBody = document.querySelector("#preview-dialog-body");
const openPreviewButton = document.querySelector("#open-preview");
let nextWindow = 0;
let highestWindow = 0;
let toastTimeout;

const appCatalog = [
  { name: "Browser", glyph: "◉" },
  { name: "Files", glyph: "▧" },
  { name: "Terminal", glyph: ">_" },
  { name: "Music", glyph: "♫" },
  { name: "Settings", glyph: "⚙" },
  { name: "Calendar", glyph: "▦" },
  { name: "Photos", glyph: "▤" },
  { name: "System", glyph: "◴" },
];

function showToast(message) {
  const toast = document.querySelector("#sim-toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 1900);
}

function setPopover(name, markup) {
  if (!name) {
    popover.hidden = true;
    popover.removeAttribute("data-panel");
    popover.replaceChildren();
    return;
  }
  if (!popover.hidden && popover.dataset.panel === name) {
    setPopover(null);
    return;
  }
  popover.dataset.panel = name;
  popover.innerHTML = `<div class="sim-popover-top"><h3>${name === "launcher" ? "Find anything" : name === "dashboard" ? "Your dashboard" : name === "quick-settings" ? "Quick settings" : "Notifications"}</h3><button type="button" data-action="close-panel" aria-label="Close panel">×</button></div>${markup}`;
  popover.hidden = false;
  if (name === "launcher") popover.querySelector(".sim-search").focus();
}

function launcherMarkup() {
  const apps = appCatalog.map(({ name, glyph }) =>
    `<button class="sim-app-launch" type="button" data-app="${name}"><span class="sim-app-glyph">${glyph}</span><span>${name}</span></button>`
  ).join("");
  return `<input class="sim-search" type="search" placeholder="Search apps and actions…" aria-label="Search apps"><div class="sim-app-grid">${apps}</div>`;
}

function dashboardMarkup() {
  const today = new Date();
  const weekday = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(today);
  const month = new Intl.DateTimeFormat(undefined, { month: "long" }).format(today);
  return `<div class="sim-dashboard-grid"><article class="sim-card"><strong>${weekday}</strong><small>${month} ${today.getDate()}</small></article><article class="sim-card"><strong>◒ &nbsp; 12°</strong><small>Clouds &amp; silver linings · Local</small></article><article class="sim-card sim-card-wide"><strong>Now playing</strong><small>Nothing playing · Open Music from the dock</small></article><article class="sim-card sim-card-wide"><strong>Workspaces</strong><small>01 · 02 · 03 · 04 &nbsp; Select a workspace from the top bar</small></article></div>`;
}

function settingsMarkup() {
  return `<label class="sim-slider-row">Brightness <input type="range" min="0" max="100" value="76"></label><label class="sim-slider-row">Volume <input type="range" min="0" max="100" value="42"></label><div class="sim-toggle-row"><span>Do not disturb</span><button class="sim-switch" type="button" data-toggle aria-pressed="false">OFF</button></div><div class="sim-toggle-row"><span>Night light</span><button class="sim-switch" type="button" data-toggle aria-pressed="true">ON</button></div><p>Monochrome · system appearance</p>`;
}

function notificationsMarkup() {
  return `<article class="sim-notice"><strong>Welcome to Caelestia</strong><small>Your monochrome desktop is ready. Open the launcher to explore your apps.</small></article><article class="sim-notice"><strong>System</strong><small>All services are running normally.</small></article>`;
}

function appContent(name) {
  if (name === "Terminal") {
    return `<div class="sim-terminal"><p>caelestia@desktop <span class="sim-terminal-output">~</span></p><p class="sim-terminal-output">Welcome. This is a safe simulated terminal.</p><form class="sim-terminal-input"><span>❯</span><input aria-label="Simulated terminal command" autocomplete="off" spellcheck="false"></form></div>`;
  }
  if (name === "Files") {
    return `<div class="sim-file-grid"><span><b>▰</b>Home</span><span><b>▤</b>Documents</span><span><b>▧</b>Downloads</span><span><b>▨</b>Pictures</span></div>`;
  }
  if (name === "Browser") {
    return `<div class="sim-browser-address">https://caelestia.example</div><div class="sim-browser-page"><h3>A calmer workspace.</h3><p>This is a small interactive desktop simulation. Explore the panels, launcher, workspaces, and app windows.</p></div>`;
  }
  if (name === "Music") {
    return `<div class="sim-dashboard-grid"><article class="sim-card sim-card-wide"><strong>♫ &nbsp; Nothing playing</strong><small>Your music player preview · playback is not connected.</small></article><article class="sim-card"><strong>‹ &nbsp; ▷ &nbsp; ›</strong><small>Playback controls</small></article></div>`;
  }
  if (name === "Settings") return settingsMarkup();
  if (name === "Calendar") return dashboardMarkup();
  return `<div class="sim-dashboard-grid"><article class="sim-card"><strong>CPU</strong><small>12% · Normal</small></article><article class="sim-card"><strong>Memory</strong><small>4.2 / 16 GB</small></article><article class="sim-card sim-card-wide"><strong>Caelestia system monitor</strong><small>Illustrative desktop preview data.</small></article></div>`;
}

function openApp(name) {
  setPopover(null);
  nextWindow += 1;
  const id = `sim-window-${nextWindow}`;
  const glyph = appCatalog.find((app) => app.name === name)?.glyph ?? "◈";
  const element = document.createElement("article");
  element.className = "sim-window is-front";
  element.id = id;
  element.style.top = `${7 + ((nextWindow - 1) % 4) * 5}%`;
  element.innerHTML = `<header class="sim-window-titlebar"><span class="sim-window-title"><span>${glyph}</span>${name}</span><button class="sim-window-close" type="button" data-close-window="${id}" aria-label="Close ${name}">×</button></header><div class="sim-window-content">${appContent(name)}</div>`;
  for (const other of windowLayer.querySelectorAll(".sim-window")) other.classList.remove("is-front");
  windowLayer.append(element);
  highestWindow += 1;
  element.style.zIndex = highestWindow;
  if (name === "Terminal") element.querySelector("input").focus();
}

function updateClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
  const date = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "2-digit", month: "short" }).format(now).toUpperCase();
  const longDate = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" }).format(now).toUpperCase();
  document.querySelector("#sim-time").textContent = time;
  document.querySelector("#sim-big-clock").innerHTML = `${time.slice(0, 2)}<span>:</span>${time.slice(-2)}`;
  document.querySelector("#sim-date").textContent = date;
  document.querySelector("#sim-long-date").textContent = longDate.replace(",", " ·");
}
updateClock();
window.setInterval(updateClock, 15000);

desktop.addEventListener("click", (event) => {
  const workspace = event.target.closest("[data-workspace]");
  if (workspace) {
    desktop.querySelectorAll(".sim-workspace").forEach((button) => {
      const active = button === workspace;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    showToast(`Workspace ${workspace.dataset.workspace}`);
    return;
  }

  const closeWindow = event.target.closest("[data-close-window]");
  if (closeWindow) {
    document.getElementById(closeWindow.dataset.closeWindow)?.remove();
    return;
  }

  const toggle = event.target.closest("[data-toggle]");
  if (toggle) {
    const enabled = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.textContent = enabled ? "ON" : "OFF";
    return;
  }

  const closePanel = event.target.closest('[data-action="close-panel"]');
  if (closePanel) {
    setPopover(null);
    return;
  }

  const app = event.target.closest("[data-app]");
  if (app) {
    openApp(app.dataset.app);
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "launcher") setPopover("launcher", launcherMarkup());
  if (action === "dashboard") setPopover("dashboard", dashboardMarkup());
  if (action === "quick-settings") setPopover("quick-settings", settingsMarkup());
  if (action === "notifications") setPopover("notifications", notificationsMarkup());
});

desktop.addEventListener("input", (event) => {
  if (!event.target.matches(".sim-search")) return;
  const query = event.target.value.trim().toLowerCase();
  desktop.querySelectorAll(".sim-app-launch").forEach((button) => {
    button.hidden = !button.dataset.app.toLowerCase().includes(query);
  });
});

desktop.addEventListener("submit", (event) => {
  if (!event.target.matches(".sim-terminal-input")) return;
  event.preventDefault();
  const input = event.target.querySelector("input");
  const output = document.createElement("p");
  const command = input.value.trim();
  output.textContent = command ? `❯ ${command} — Preview only; no command was run.` : "❯";
  event.target.before(output);
  input.value = "";
});

function enableWindowDragging() {
  let drag = null;
  desktop.addEventListener("pointerdown", (event) => {
    const titlebar = event.target.closest(".sim-window-titlebar");
    if (!titlebar || event.target.closest(".sim-window-close")) return;
    const windowElement = titlebar.closest(".sim-window");
    const rect = windowElement.getBoundingClientRect();
    const desktopRect = desktop.getBoundingClientRect();
    windowElement.classList.add("is-front");
    windowElement.style.zIndex = ++highestWindow;
    drag = {
      windowElement,
      startX: event.clientX,
      startY: event.clientY,
      left: ((rect.left - desktopRect.left) / desktopRect.width) * 100,
      top: ((rect.top - desktopRect.top) / desktopRect.height) * 100,
    };
    titlebar.setPointerCapture(event.pointerId);
  });
  desktop.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const bounds = desktop.getBoundingClientRect();
    const nextLeft = drag.left + ((event.clientX - drag.startX) / bounds.width) * 100;
    const nextTop = drag.top + ((event.clientY - drag.startY) / bounds.height) * 100;
    drag.windowElement.style.left = `${Math.max(1, Math.min(92, nextLeft))}%`;
    drag.windowElement.style.top = `${Math.max(10, Math.min(65, nextTop))}%`;
    drag.windowElement.style.transform = "none";
  });
  for (const name of ["pointerup", "pointercancel"]) desktop.addEventListener(name, () => { drag = null; });
  desktop.addEventListener("click", (event) => {
    const windowElement = event.target.closest(".sim-window");
    if (!windowElement) return;
    for (const other of desktop.querySelectorAll(".sim-window")) other.classList.remove("is-front");
    windowElement.classList.add("is-front");
    windowElement.style.zIndex = ++highestWindow;
  });
}
enableWindowDragging();

openPreviewButton.addEventListener("click", () => {
  dialogBody.append(desktop);
  previewDialog.showModal();
});

function restorePreview() {
  document.querySelector("#preview-stage").append(desktop);
}

document.querySelector("#close-preview").addEventListener("click", () => previewDialog.close());
previewDialog.addEventListener("close", restorePreview);
previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) previewDialog.close();
});
window.addEventListener("resize", () => {
  if (!previewDialog.open && desktop.parentElement === dialogBody) restorePreview();
});

const commandByDistro = {
  arch: {
    command: "git clone https://github.com/Ezio-F4/caelestia-monochrome-site.git\ncd caelestia-monochrome-site\n./setup.sh",
    note: "Arch Linux · pacman will ask before installing packages.",
  },
  ubuntu: {
    command: "git clone https://github.com/Ezio-F4/caelestia-monochrome-site.git\ncd caelestia-monochrome-site\n./setup.sh",
    note: "Ubuntu 24.04+ · apt will ask before installing packages.",
  },
};

const installTabs = document.querySelectorAll(".install-tab");
const installCommand = document.querySelector("#install-command");
const installFootnote = document.querySelector("#install-footnote");

for (const tab of installTabs) {
  tab.addEventListener("click", () => {
    const selection = commandByDistro[tab.dataset.distro];
    installCommand.textContent = selection.command;
    installFootnote.textContent = selection.note;

    for (const otherTab of installTabs) {
      const selected = otherTab === tab;
      otherTab.classList.toggle("is-selected", selected);
      otherTab.setAttribute("aria-selected", String(selected));
    }
  });
}

const copyButton = document.querySelector("#copy-command");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(installCommand.textContent);
    copyButton.textContent = "COPIED";
    window.setTimeout(() => { copyButton.textContent = "COPY"; }, 1600);
  } catch (error) {
    copyButton.textContent = "COPY FAILED";
    window.setTimeout(() => { copyButton.textContent = "COPY"; }, 1600);
  }
});
