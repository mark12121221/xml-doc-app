import fs from "node:fs";

export function attachRemoteSource(app) {
  app.get("/remote/documents.xml", (req, res) => {
    const xml = fs.readFileSync("documents.xml", "utf-8");
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.send(xml);
  });
}
