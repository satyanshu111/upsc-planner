const { json, readSession } = require("../lib/auth");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return json(res, 405, { ok: false, message: "Use GET for session." });
  }

  try {
    const session = readSession(req);
    if (!session) {
      return json(res, 401, { ok: false, message: "Not signed in." });
    }
    return json(res, 200, {
      ok: true,
      user: { username: session.username },
    });
  } catch (error) {
    return json(res, 500, {
      ok: false,
      message: error.message || "Session check failed.",
    });
  }
};
