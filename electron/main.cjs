// Windows desktop shell for My Faith. It serves the same static build the
// Android app bundles (dist/client from `CAPACITOR_BUILD=true bun run build`)
// from inside the app over http://127.0.0.1, so reading and search work offline.
const { app, BrowserWindow, dialog, net, shell } = require("electron");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { Readable, pipeline } = require("node:stream");
const { pathToFileURL } = require("node:url");

// Saved data belongs to this origin; the port comes from the app name, so keep the name stable.
const PORT =
  20000 +
  ([...app.getName()].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 0) % 12000);
const HOST = `127.0.0.1:${PORT}`;
const CLIENT = path.join(__dirname, "dist");

async function fileResponse(file) {
  const response = await net.fetch(pathToFileURL(file).href);
  const type = response.headers.get("content-type") ?? "application/octet-stream";
  return new Response(response.body, {
    status: 200,
    headers: { "content-type": type, "content-length": String(fs.statSync(file).size) },
  });
}

async function respond(req) {
  const url = new URL(req.url, `http://${HOST}`);
  const file = path.join(CLIENT, decodeURIComponent(url.pathname));
  if (file.startsWith(CLIENT + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    return fileResponse(file);
  }
  // A missing file (for example the website's offline worker) is a 404; a page address gets the app.
  if (path.extname(url.pathname)) return new Response("Not found", { status: 404 });
  return fileResponse(path.join(CLIENT, "index.html"));
}

const server = http.createServer(async (req, res) => {
  const site = req.headers["sec-fetch-site"];
  const navigation =
    req.method === "GET" &&
    req.headers["sec-fetch-mode"] === "navigate" &&
    req.headers["sec-fetch-dest"] === "document";
  if (
    req.headers.host !== HOST ||
    (site && site !== "same-origin" && site !== "none" && !navigation)
  ) {
    return res.writeHead(403).end();
  }
  try {
    const response = await respond(req);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) pipeline(Readable.fromWeb(response.body), res, () => {});
    else res.end();
  } catch (error) {
    console.error(error);
    res.writeHead(500).end(String(error));
  }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 820,
    autoHideMenuBar: true,
    backgroundColor: "#f4ecd8",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  win.loadURL(`http://${HOST}/`);
}

app.on("web-contents-created", (_event, contents) => {
  contents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(`http://${HOST}/`)) return { action: "allow" };
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  contents.on("will-navigate", (event, url) => {
    if (url.startsWith(`http://${HOST}/`)) return;
    event.preventDefault();
    if (/^https?:/.test(url)) shell.openExternal(url);
  });
});

if (!app.requestSingleInstanceLock()) app.exit(0);
app.on("second-instance", () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win?.isMinimized()) win.restore();
  win?.focus();
});
app.on("window-all-closed", () => app.quit());
app.whenReady().then(() => {
  server.once("error", (error) => {
    dialog.showErrorBox(app.getName(), `Could not start: port ${PORT} is in use (${error.code}).`);
    app.quit();
  });
  server.listen(PORT, "127.0.0.1", createWindow);
});
