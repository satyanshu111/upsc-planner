const {
  browserUsersCookieHeader,
  cookieHeader,
  createToken,
  getBrowserUsers,
  getConfiguredUsers,
  hashPassword,
  json,
  readJson,
} = require("../lib/auth");

function signupCode() {
  return process.env.SIGNUP_CODE || (process.env.VERCEL === "1" ? "" : "join2027");
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return json(res, 405, { ok: false, message: "Use POST for signup." });
  }

  try {
    const code = signupCode();
    if (!code) {
      return json(res, 403, {
        ok: false,
        message: "Signup is not enabled. Add SIGNUP_CODE in Vercel.",
      });
    }

    const body = await readJson(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const providedCode = String(body.signupCode || "");

    if (providedCode !== code) {
      return json(res, 403, { ok: false, message: "Wrong signup code." });
    }
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
      return json(res, 400, {
        ok: false,
        message: "Use 3-32 letters, numbers, dots, hyphens or underscores.",
      });
    }
    if (password.length < 8) {
      return json(res, 400, {
        ok: false,
        message: "Password must be at least 8 characters.",
      });
    }

    const configured = getConfiguredUsers();
    const browserUsers = getBrowserUsers(req);
    const exists = [...configured, ...browserUsers].some(
      (user) => user.username.toLowerCase() === username.toLowerCase(),
    );
    if (exists) {
      return json(res, 409, { ok: false, message: "That username already exists." });
    }
    if (browserUsers.length >= 10) {
      return json(res, 400, {
        ok: false,
        message: "This browser already has 10 local users.",
      });
    }

    const updatedUsers = [
      ...browserUsers,
      {
        username,
        password: hashPassword(password),
        createdAt: new Date().toISOString(),
      },
    ];

    res.setHeader("Set-Cookie", [
      browserUsersCookieHeader(updatedUsers, req),
      cookieHeader(createToken(username), req),
    ]);
    return json(res, 200, { ok: true, user: { username } });
  } catch (error) {
    return json(res, 500, {
      ok: false,
      message: error.message || "Signup failed.",
    });
  }
};
