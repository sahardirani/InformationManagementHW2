const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const databaseFilePath = path.join(__dirname, "data.sqlite");
const db = new sqlite3.Database(databaseFilePath);

function initializeDatabase() {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS buddies (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				display_name TEXT NOT NULL,
				bio TEXT,
				interests TEXT,
				languages TEXT,
				contact TEXT NOT NULL,
				created_at TEXT DEFAULT (datetime('now'))
			)`
    );

    db.run(
      `CREATE TABLE IF NOT EXISTS events (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				title TEXT NOT NULL,
				message TEXT,
				date TEXT,
				time TEXT,
				place TEXT,
				category TEXT,
				languages TEXT,
				organizer_name TEXT NOT NULL,
				organizer_contact TEXT NOT NULL,
				created_at TEXT DEFAULT (datetime('now'))
			)`
    );

    // Seed minimal demo data if tables are empty
    db.get("SELECT COUNT(*) as count FROM buddies", (err, row) => {
      if (err) return;
      if (row && row.count === 0) {
        const seedBuddies = [
          [
            "Alex M.",
            "Computer Science student into AI and hiking.",
            "AI,Hiking,Chess",
            "EN,DE",
            "alex@example.com",
          ],
          [
            "Sara K.",
            "Econ masters, loves coffee chats.",
            "Economics,Coffee",
            "EN",
            "@sara_telegram",
          ],
          [
            "Luca",
            "Data Science, football on weekends.",
            "Data,Football",
            "EN,IT",
            "luca@example.com",
          ],
          [
            "Maya",
            "Psychology MA, book club host.",
            "Psych,Books",
            "EN,DE",
            "@maya_ig",
          ],
          [
            "Jonas",
            "EE student, bouldering and coding.",
            "Bouldering,Coding",
            "DE,EN",
            "jonas@example.com",
          ],
          [
            "Nina",
            "Law & tennis. New to Zürich!",
            "Law,Tennis",
            "EN,FR",
            "nina@example.com",
          ],
        ];
        const stmt = db.prepare(
          "INSERT INTO buddies (display_name, bio, interests, languages, contact) VALUES (?, ?, ?, ?, ?)"
        );
        for (const b of seedBuddies) stmt.run(b);
        stmt.finalize();
      }
    });

    db.get("SELECT COUNT(*) as count FROM events", (err, row) => {
      if (err) return;
      if (row && row.count === 0) {
        const seedEvents = [
          [
            "Going to Uni Party",
            "Heading to the welcome party—who wants to join?",
            "2025-10-20",
            "21:00",
            "Züri West",
            "Parties",
            "EN",
            "Alex",
            "alex@example.com",
          ],
          [
            "Study Sprint",
            "2h study session at library.",
            "2025-10-18",
            "14:00",
            "UZH Main Library",
            "Study",
            "EN,DE",
            "Sara",
            "@sara_telegram",
          ],
          [
            "Morning Run",
            "Lake run, slow pace.",
            "2025-10-19",
            "08:00",
            "Zürichsee",
            "Sports",
            "EN",
            "Luca",
            "luca@example.com",
          ],
          [
            "Museum Visit",
            "Kunsthaus this weekend.",
            "2025-10-19",
            "11:00",
            "Kunsthaus",
            "Culture",
            "DE,EN",
            "Maya",
            "@maya_ig",
          ],
          [
            "Café Chat",
            "Casual coffee chat about careers.",
            "",
            "",
            "Polyterrasse Café",
            "Other",
            "EN",
            "Jonas",
            "jonas@example.com",
          ],
          [
            "Bouldering",
            "Evening bouldering—beginners welcome!",
            "2025-10-21",
            "18:30",
            "Minimum Zürich",
            "Sports",
            "EN,DE",
            "Nina",
            "nina@example.com",
          ],
        ];
        const stmt = db.prepare(
          "INSERT INTO events (title, message, date, time, place, category, languages, organizer_name, organizer_contact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
        );
        for (const e of seedEvents) stmt.run(e);
        stmt.finalize();
      }
    });
  });
}

initializeDatabase();

module.exports = db;
