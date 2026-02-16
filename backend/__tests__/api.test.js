import request from "supertest";
import fs from "node:fs";
import { createApp } from "../src/app.js";
import { importFromXmlString } from "../src/importer.js";

test("GET /api/documents returns list", async () => {
  // Import data before the request
  const xml = fs.readFileSync("documents.xml", "utf-8");
  await importFromXmlString(xml);

  const app = createApp();
  const res = await request(app).get("/api/documents?sort=createdAt&order=desc");

  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThan(0);

  // Сheck that the object has the key fields
  const doc = res.body[0];
  expect(doc).toHaveProperty("id");
  expect(doc).toHaveProperty("title");
  expect(doc).toHaveProperty("createdAt");
});

test("GET /api/documents supports filtering", async () => {
  const app = createApp();
  const res = await request(app).get("/api/documents?category=iekšējs");

  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);

  // if something is returned — the category should match for everyone
  for (const row of res.body) {
    expect(row.category).toBe("iekšējs");
  }
});
