import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "isa-db.json");

export function readDbFile<T>(key: string, fallback: T): T {
  try {
    if (!fs.existsSync(DB_FILE)) return fallback;
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return (parsed[key] as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeDbFile<T>(key: string, value: T): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let current: Record<string, unknown> = {};
    if (fs.existsSync(DB_FILE)) {
      try {
        current = JSON.parse(fs.readFileSync(DB_FILE, "utf8")) as Record<string, unknown>;
      } catch {
        current = {};
      }
    }
    current[key] = value;
    const tmp = `${DB_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(current, null, 2), "utf8");
    fs.renameSync(tmp, DB_FILE);
  } catch {
    // Graceful no-op in read-only serverless environments; in-memory state still works
  }
}
