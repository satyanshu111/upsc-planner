const crypto = require("crypto");

const COOKIE_NAME = "upsc_planner_session";
const LOCAL_USERS_COOKIE_NAME = "upsc_planner_local_users";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const LOCAL_USERS_SECONDS = 60 * 60 * 24 * 365;

function json(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  if (req.body) {
    if (typeof req.body === "string") {
      return Promise.resolve(JSON.parse(req.body || "{}"));
    }
    return Promise.resolve(req.body);
  }

  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024 * 32) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function getConfiguredUsers() {
  const raw = process.env.PLANNER_USERS || "";
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const index = entry.indexOf(":");
      if (index === -1) return null;
      const username = entry.slice(0, index).trim();
      const password = entry.slice(index + 1).trim();
      if (!username || !password) return null;
      return { username, password };
    })
    .filter(Boolean);
}

function getSecret() {
  const secret = process.env.SESSION_SECRET || "";
  if (secret.length < 24) {
    throw new Error("SESSION_SECRET must be at least 24 characters.");
  }
  return secret;
}

function base64url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function fromBase64url(input) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - (normalized.length % 4)) % 4);
  return Buffer.from(normalized + padding, "base64").toString("utf8");
}

function sign(value) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function verifyPassword(provided, stored) {
  if (stored.startsWith("pbkdf2$")) {
    const [, iterationsText, salt, expected] = stored.split("$");
    const iterations = Number(iterationsText);
    if (!iterations || !salt || !expected) return false;
    const actual = crypto
      .pbkdf2Sync(provided, salt, iterations, 32, "sha256")
      .toString("hex");
    return safeEqual(actual, expected);
  }
  if (stored.startsWith("$sha256$")) {
    const providedHash = crypto.createHash("sha256").update(provided).digest("hex");
    return safeEqual(providedHash, stored.slice("$sha256$".length));
  }
  return safeEqual(provided, stored);
}

function hashPassword(password) {
  const iterations = 120000;
  const salt = crypto.randomBytes(16).toString("base64url");
  const hash = crypto
    .pbkdf2Sync(password, salt, iterations, 32, "sha256")
    .toString("hex");
  return `pbkdf2$${iterations}$${salt}$${hash}`;
}

function createToken(username) {
  const payload = {
    username,
    issuedAt: Date.now(),
    expiresAt: Date.now() + SESSION_SECONDS * 1000,
  };
  const encoded = base64url(JSON.stringify(payload));
  return `${encoded}.${sign(encoded)}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature || !safeEqual(signature, sign(encoded))) return null;

  try {
    const payload = JSON.parse(fromBase64url(encoded));
    if (!payload.username || payload.expiresAt < Date.now()) return null;
    return payload;
  } catch (error) {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  return header.split(";").reduce((cookies, pair) => {
    const index = pair.indexOf("=");
    if (index === -1) return cookies;
    const key = pair.slice(0, index).trim();
    const value = decodeURIComponent(pair.slice(index + 1).trim());
    cookies[key] = value;
    return cookies;
  }, {});
}

function buildCookie(name, value, req, maxAge) {
  const forwardedProto = req.headers["x-forwarded-proto"];
  const secure = process.env.VERCEL === "1" || forwardedProto === "https";
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

function cookieHeader(value, req) {
  return buildCookie(COOKIE_NAME, value, req, SESSION_SECONDS);
}

function clearCookieHeader() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

function readSession(req) {
  const token = parseCookies(req)[COOKIE_NAME];
  return verifyToken(token);
}

function createSignedJsonCookie(name, payload, req, maxAge) {
  const encoded = base64url(JSON.stringify(payload));
  return buildCookie(name, `${encoded}.${sign(`${name}:${encoded}`)}`, req, maxAge);
}

function readSignedJsonCookie(req, name, fallback) {
  const value = parseCookies(req)[name];
  if (!value || !value.includes(".")) return fallback;
  const [encoded, signature] = value.split(".");
  if (!encoded || !signature || !safeEqual(signature, sign(`${name}:${encoded}`))) {
    return fallback;
  }
  try {
    return JSON.parse(fromBase64url(encoded));
  } catch (error) {
    return fallback;
  }
}

function getBrowserUsers(req) {
  const users = readSignedJsonCookie(req, LOCAL_USERS_COOKIE_NAME, []);
  return Array.isArray(users) ? users : [];
}

function browserUsersCookieHeader(users, req) {
  return createSignedJsonCookie(
    LOCAL_USERS_COOKIE_NAME,
    users.slice(0, 10),
    req,
    LOCAL_USERS_SECONDS,
  );
}

function getUsers(req) {
  return [...getConfiguredUsers(), ...getBrowserUsers(req)];
}

module.exports = {
  browserUsersCookieHeader,
  clearCookieHeader,
  cookieHeader,
  createToken,
  getBrowserUsers,
  getConfiguredUsers,
  getUsers,
  hashPassword,
  json,
  readJson,
  readSession,
  verifyPassword,
};
