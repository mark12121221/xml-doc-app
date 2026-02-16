import express from "express";
import cors from "cors";
import { attachRemoteSource } from "./remoteSource.js";
import { api } from "./api.js";
import { loadRemoteXml } from "./loader.js";
import { importFromXmlString } from "./importer.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => {
    res.send("Backend is running. Try /remote/documents.xml or /api/documents");
  });

  app.get("/health", (req, res) => res.json({ ok: true }));

  // simulated remote XML endpoint
  attachRemoteSource(app);

  // API
  app.use("/api", api);

  // import endpoint
  app.post("/api/import", async (req, res) => {
    try {
      const remoteUrl = req.body?.remoteUrl || "http://localhost:3000/remote/documents.xml";
      const xml = await loadRemoteXml(remoteUrl);
      const count = await importFromXmlString(xml);
      res.json({ ok: true, imported: count, remoteUrl });
    } catch (e) {
      res.status(500).json({ ok: false, error: String(e.message || e) });
    }
  });

  return app;
}
