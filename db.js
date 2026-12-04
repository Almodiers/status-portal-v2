// Database setup for Status Portal v2 (SQLite)
const Database = require("better-sqlite3");
const config = require("./config");

const db = new Database(config.dbFile);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id        INTEGER PRIMARY KEY,
    username  TEXT UNIQUE NOT NULL,
    password  TEXT NOT NULL,
    role      TEXT NOT NULL DEFAULT 'student',
    email     TEXT
  );
  CREATE TABLE IF NOT EXISTS posts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    author_id  INTEGER NOT NULL,
    text       TEXT NOT NULL,
    visibility TEXT NOT NULL DEFAULT 'public',
    image      TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS log (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    moderator  TEXT,
    action     TEXT,
    post_id    INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed data for the demo
const count = db.prepare("SELECT COUNT(*) AS n FROM users").get().n;
if (count === 0) {
  const addUser = db.prepare(
    "INSERT INTO users (id, username, password, role, email) VALUES (?, ?, ?, ?, ?)"
  );
  addUser.run(1001, "mary", "spring2026", "student", "mary@campuspulse.example");
  addUser.run(1043, "john", "patriots!", "student", "john@campuspulse.example");
  addUser.run(2001, "dana", "Founder#1", "moderator", "dana@campuspulse.example");

  const addPost = db.prepare(
    "INSERT INTO posts (author_id, text, visibility) VALUES (?, ?, ?)"
  );
  addPost.run(1001, "Midterms are done!", "public");
  addPost.run(1043, "Looking for a study group for CYSE 411", "public");
  addPost.run(1043, "Note to self: ask for an extension", "private");
}

module.exports = db;
