const express = require("express");
const { M50Client, M50Error } = require("./m50Client");

let sharedClient;

function getClient() {
  if (!sharedClient) {
    sharedClient = new M50Client({
      baseUrl: process.env.M50_BASE_URL || "http://192.168.0.8",
      username: process.env.M50_USERNAME || "admin",
      password: process.env.M50_PASSWORD || "",
      timeoutMs: Number(process.env.M50_TIMEOUT_MS || 10000),
    });
  }

  return sharedClient;
}

function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/m50/login-analysis", async (_req, res, next) => {
    try {
      const client = getClient();
      const analysis = await client.fetchLoginAnalysis();
      res.json({
        baseUrl: process.env.M50_BASE_URL || "http://192.168.0.8",
        login: {
          title: analysis.title,
          account: analysis.account,
          message: analysis.message,
          captchaRequired: analysis.captchaRequired,
          sessionEstablished: analysis.sessionEstablished,
          url: analysis.url,
        },
        page: {
          forms: analysis.forms,
          links: analysis.links,
          frames: analysis.frames,
          textPreview: analysis.textPreview,
        },
      });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/m50/page", async (req, res, next) => {
    try {
      const client = getClient();
      const includeHtml = Boolean(req.body?.includeHtml);
      const requestedPath = req.body?.path || "/home.asp";
      const result = await client.fetchPage(requestedPath);

      res.json({
        requestedPath,
        login: result.login,
        page: {
          ...result.page,
          html: includeHtml ? result.html : undefined,
        },
      });
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/m50/aps", async (_req, res, next) => {
    try {
      const client = getClient();
      const result = await client.fetchApOnlineList();
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/m50/clients", async (_req, res, next) => {
    try {
      const client = getClient();
      const result = await client.fetchWirelessClientList();
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    if (error instanceof M50Error) {
      res.status(error.statusCode).json({
        error: error.message,
        details: error.details,
      });
      return;
    }

    res.status(500).json({
      error: error.message || "Unknown server error",
    });
  });

  return app;
}

module.exports = {
  createApp,
};