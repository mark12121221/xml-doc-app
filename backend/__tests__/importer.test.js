import fs from "node:fs";
import { importFromXmlString } from "../src/importer.js";
import { db } from "../src/db.js";

test("imports XML into sqlite", async () => {
  const xml = fs.readFileSync("documents.xml", "utf-8");
  const n = await importFromXmlString(xml);

  expect(n).toBeGreaterThan(0);

  const cnt = db.prepare("SELECT COUNT(*) as c FROM documents").get().c;
  expect(cnt).toBeGreaterThan(0);
});
