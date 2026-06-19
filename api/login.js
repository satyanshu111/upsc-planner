const {
  cookieHeader,
  createToken,
  getUsers,
  json,
  readJson,
  verifyPassword,
} = require("../lib/auth");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return json(res, 405, { ok: false, message: "Use POST for login." });
  }

  try {
    const users = getUsers(req);
    if (!users.length) {
      return json(res, 500, {
        ok: false,
        message: "No planner users are configured.",
      });
    }

    const body = await readJson(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const user = users.find((candidate) => candidate.username === username);

    if (!user || !verifyPassword(password, user.password)) {
      return json(res, 401, {
        ok: false,
        message: "Incorrect username or password.",
      });
    }

    res.setHeader("Set-Cookie", cookieHeader(createToken(username), req));
    return json(res, 200, { ok: true, user: { username } });
  } catch (error) {
    return json(res, 500, {
      ok: false,
      message: error.message || "Login failed.",
    });
  }
};
