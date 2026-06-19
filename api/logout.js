const { clearCookieHeader, json } = require("../lib/auth");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return json(res, 405, { ok: false, message: "Use POST for logout." });
  }

  res.setHeader("Set-Cookie", clearCookieHeader());
  return json(res, 200, { ok: true });
};
