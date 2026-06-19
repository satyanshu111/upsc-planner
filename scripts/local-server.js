const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.resolve(__dirname, "..");
const envPath = path.join(root, ".env.local");

if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = value;
  }
}

process.env.PLANNER_USERS =
  process.env.PLANNER_USERS || "satyanshu:planner2027";
process.env.SESSION_SECRET =
  process.env.SESSION_SECRET ||
  "local-development-secret-change-this-before-vercel";
process.env.SIGNUP_CODE = process.env.SIGNUP_CODE || "join2027";

const handlers = {
  "/api/login": require("../api/login"),
  "/api/logout": require("../api/logout"),
  "/api/signup": require("../api/signup"),
  "/api/session": require("../api/session"),
};

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function sendFile(res, filePath) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.statusCode = 404;
      res.end("Not found");
      return;
    }
    res.setHeader(
      "Content-Type",
      contentTypes[path.extname(filePath)] || "application/octet-stream",
    );
    res.end(content);
  });
}

function serveStatic(req, res) {
  const url = new URL(req.url, "http://localhost");
  const requestedPath = decodeURIComponent(url.pathname);
  const safePath = requestedPath === "/" ? "/index.html" : requestedPath;
  const filePath = path.normalize(path.join(root, safePath));

  if (!filePath.startsWith(root)) {
    res.statusCode = 403;
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath);
    return;
  }

  sendFile(res, path.join(root, "index.html"));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const handler = handlers[url.pathname];

  if (handler) {
    handler(req, res);
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, message: "API route not found." }));
    return;
  }

  serveStatic(req, res);
});

const port = Number(process.env.PORT || 4177);
server.listen(port, () => {
  console.log(`UPSC planner running at http://localhost:${port}`);
  console.log("Local demo login: satyanshu / planner2027");
});
