/**
 * Journal — stockage 100 % LOCAL (SQLite on-device).
 *
 * GARDE-FOU NON NÉGOCIABLE (§2.1 / §8.1) : le contenu du journal (corps,
 * « petite victoire », « intention ») ne quitte JAMAIS l'appareil. Pas de
 * backup serveur, pas d'analytics, pas de réseau. Cette base est le SEUL
 * dépôt ; rien ici ne doit être recopié dans un store réseau ou un payload.
 */

import * as SQLite from 'expo-sqlite';

export type JournalEntry = {
  id: number;
  createdAt: number;
  updatedAt: number;
  body: string;
  victory: string;
  intention: string;
};

export type JournalDraft = {
  body: string;
  victory: string;
  intention: string;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('emolynx-journal.db').then(async (db) => {
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS entries (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL,
          body TEXT NOT NULL DEFAULT '',
          victory TEXT NOT NULL DEFAULT '',
          intention TEXT NOT NULL DEFAULT ''
        );
      `);
      return db;
    });
  }
  return dbPromise;
}

const COLS = 'id, created_at AS createdAt, updated_at AS updatedAt, body, victory, intention';

export async function listEntries(): Promise<JournalEntry[]> {
  const db = await getDb();
  return db.getAllAsync<JournalEntry>(`SELECT ${COLS} FROM entries ORDER BY created_at DESC`);
}

export async function getEntry(id: number): Promise<JournalEntry | null> {
  const db = await getDb();
  return db.getFirstAsync<JournalEntry>(`SELECT ${COLS} FROM entries WHERE id = ?`, id);
}

export async function createEntry(draft: JournalDraft): Promise<number> {
  const db = await getDb();
  const now = Date.now();
  const result = await db.runAsync(
    'INSERT INTO entries (created_at, updated_at, body, victory, intention) VALUES (?, ?, ?, ?, ?)',
    now,
    now,
    draft.body,
    draft.victory,
    draft.intention,
  );
  return result.lastInsertRowId;
}

export async function updateEntry(id: number, draft: JournalDraft): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'UPDATE entries SET updated_at = ?, body = ?, victory = ?, intention = ? WHERE id = ?',
    Date.now(),
    draft.body,
    draft.victory,
    draft.intention,
    id,
  );
}

export async function deleteEntry(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM entries WHERE id = ?', id);
}

/** Purge TOTALE du journal local (suppression de compte). */
export async function clearAllEntries(): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM entries');
}
