import { XMLParser } from "fast-xml-parser";
import { db } from "./db.js";

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });

export async function importFromXmlString(xmlText) {
  const obj = parser.parse(xmlText);
  const docs = obj?.documents?.document ?? [];
  const list = Array.isArray(docs) ? docs : [docs];

  const insert = db.prepare(`
    INSERT INTO documents (id, title, description, responsibleUnit, createdAt, url, fileType, readingMinutes, importance, category, isActive)
    VALUES (@id, @title, @description, @responsibleUnit, @createdAt, @url, @fileType, @readingMinutes, @importance, @category, @isActive)
    ON CONFLICT(id) DO UPDATE SET
      title=excluded.title,
      description=excluded.description,
      responsibleUnit=excluded.responsibleUnit,
      createdAt=excluded.createdAt,
      url=excluded.url,
      fileType=excluded.fileType,
      readingMinutes=excluded.readingMinutes,
      importance=excluded.importance,
      category=excluded.category,
      isActive=excluded.isActive
  `);

  const tx = db.transaction((rows) => {
    for (const d of rows) {
      insert.run({
        id: d.id,
        title: d.title,
        description: d.description,
        responsibleUnit: d.responsibleUnit,
        createdAt: d.createdAt,
        url: d.url,
        fileType: d.fileType,
        readingMinutes: Number(d.readingMinutes),
        importance: d.importance,
        category: d.category,
        isActive: d.isActive,
      });
    }
  });

  tx(list);
  return list.length;
}
