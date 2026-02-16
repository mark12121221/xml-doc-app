import Database from "better-sqlite3";

export const db = new Database("documents.db");

db.exec(`
CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  responsibleUnit TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  url TEXT NOT NULL,
  fileType TEXT NOT NULL,
  readingMinutes INTEGER NOT NULL,
  importance TEXT NOT NULL,
  category TEXT NOT NULL,
  isActive TEXT NOT NULL
);
`);
