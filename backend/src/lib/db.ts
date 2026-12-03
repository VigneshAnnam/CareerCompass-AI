import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '..', '..', 'data');

function ensureFile(filePath: string, defaultData: unknown): void {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
  }
}

export function readDb<T>(collection: string): T {
  const filePath = path.join(DATA_DIR, `${collection}.json`);
  ensureFile(filePath, []);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

export function writeDb<T>(collection: string, data: T): void {
  const filePath = path.join(DATA_DIR, `${collection}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export function findById<T extends { id: string }>(collection: string, id: string): T | undefined {
  const items = readDb<T[]>(collection);
  return items.find((item) => item.id === id);
}

export function findByField<T>(collection: string, field: keyof T, value: unknown): T | undefined {
  const items = readDb<T[]>(collection);
  return items.find((item) => item[field] === value);
}

export function insertOne<T extends { id: string }>(collection: string, item: T): T {
  const items = readDb<T[]>(collection);
  items.push(item);
  writeDb(collection, items);
  return item;
}

export function updateById<T extends { id: string }>(collection: string, id: string, updates: Partial<T>): T | null {
  const items = readDb<T[]>(collection);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...updates };
  writeDb(collection, items);
  return items[index];
}

export function deleteById(collection: string, id: string): boolean {
  const items = readDb<{ id: string }[]>(collection);
  const filtered = items.filter((item) => item.id !== id);
  if (filtered.length === items.length) return false;
  writeDb(collection, filtered);
  return true;
}
