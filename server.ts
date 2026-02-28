import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("memoria.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS memories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    captured_on TEXT NOT NULL,
    size TEXT,
    location TEXT,
    image_url TEXT,
    is_favorite INTEGER DEFAULT 0,
    is_archived INTEGER DEFAULT 0,
    category TEXT DEFAULT 'Photos'
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender TEXT NOT NULL,
    content TEXT NOT NULL,
    timestamp TEXT NOT NULL,
    memory_id INTEGER,
    image_url TEXT,
    FOREIGN KEY(memory_id) REFERENCES memories(id)
  );
`);

// Seed data if empty
const count = db.prepare("SELECT count(*) as count FROM memories").get() as { count: number };
if (count.count === 0) {
  const insertMemory = db.prepare(`
    INSERT INTO memories (title, type, captured_on, size, location, image_url, is_favorite, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertMemory.run("Beach Sunset", "High Resolution JPEG", "2023-10-24 14:30", "4.2 MB", "Rivoli St, Paris, France", "https://lh3.googleusercontent.com/aida-public/AB6AXuBKJqWWgECIkxphsw2NZKrNumQflLj6Wi7dzL-pLMpVQ1Ous7bjDVzVOVMh2mIE8QG3Iew9b18-ub4y8AkRHmdhfUyEg3ClFX2oBiZcPuRzWYpNrEc5jpMCPxXqse_HEVnL3JannwArVKaFiKe-LfHlA0H6pyh61iTB-hQ5g-Vf-sjkSLqmSHmqC0ETIHvxuXdI-mQE_CCEJvqxwJjAvUV6miEL6UF49rFrQ15vcqWloGH5jIr4zyRYhRYjrAoXmHdYA5NNNZVPtUxG", 1, "Photos");
  insertMemory.run("Family Dinner", "JPEG", "2023-10-22 19:15", "2.1 MB", "Home", "https://lh3.googleusercontent.com/aida-public/AB6AXuCifVfC2ZWfptQ23qzXMMrAXO0jxtotv_41WzARdzrcN7RzdcJfb-m-GO-45UrBpP10b-XXOuvUEf304VXp1A7fMEcPDMkrO0n2w0YBTYhzxBZO4il6T78jmrkXwWz3PRlyQBMptczLoOLwTQwsyjkKTNOhnRxOfQYwt2ULKLH8hgmeI8HAtlMcMEKTx1nbpNUO2E77ZI4d14yJ4Cz-4Wsa7cG1bd7HXeaqr2E_eyv4bfH5aKO487JVSGtv9eok2Yo9-VJRDNryYNje", 0, "Photos");
  insertMemory.run("Project Draft v2", "PDF Document", "2023-10-20 10:05", "2.4 MB", "Office", null, 0, "Documents");
  insertMemory.run("Mountain Hike", "JPEG", "2023-10-15 08:45", "3.8 MB", "Zermatt, Switzerland", "https://lh3.googleusercontent.com/aida-public/AB6AXuDAwJ8JNLxzFKfocC6f9glK2HajoosT_ZFETkh8oPDHgsFuA2lrb6xjysljU_IWqUZ4V0rcPLCKbhvnUQG1koqV343Bt7gGLZcFIZTzIgcB6P9IPlDwhLNWj6ZgKb8nirWFH2W6R9qk3VmAqW_Z4uNyPmZnSSUn4iHlEmLS-Qm0NX1aO66D5B_AADcnpZ0ivlxSDXlvrWMKB8O9GUxropKXrEpRZDPe3PFbN4HQ8SiBVF8AXhcmMCsiQxbtmbBgn4ne5hOi5gEjzL1q", 0, "Photos");
  insertMemory.run("City Lights", "JPEG", "2023-10-12 22:30", "5.1 MB", "Tokyo, Japan", "https://lh3.googleusercontent.com/aida-public/AB6AXuAxrrI532MfSC0SSXPTLWJ7vkzjy6Ouxwqdvou3d_kbQkB4X22-oDT-sQiW6YmB7EKTftABqB3OPJLuMytNqLRYnkx9As5HtcX693mYiey4GU11TF1nBu5QWzuaPq1uRsrTcW5Lbg4HPIoALO--Ey3NrNRsCxOwLE7VBSpkQQUX3xgx0iWbF0XHNeKFYrJhpGRfgzQPIHsrckJLF1o1aAz2WYEQ4W0u76iS15AOxT_eTdm9pEsfC6z2P2smer0s5C6OKnO0SOrpcH4h", 0, "Photos");
  insertMemory.run("Autumn Walk", "JPEG", "2023-10-08 16:20", "3.2 MB", "Central Park, NY", "https://lh3.googleusercontent.com/aida-public/AB6AXuBH-JAEtmQcsNXMdKiG265d6NmA9vTs5lpsXtllTjI8UdbUEfN6r3SiooTHZ8V0ZO4xhhG0X06GWILPgOG2qx9xWqreRqDa2tHlKsEOBAeoiN00B-sPUYeaykIf-gJesbe9z_ZUnVMl0j3UCXAt-zfDzEq8Vy8P6IwEv9tBc35_hMIZ1fcUaEe8MAHbjxyRF20XgDDTWrMVa2-uk7HnlHOCk8Rxx8bjiePfmWIyBlszmh3tfpAj1kk3y8pFKrAx8htOZXPMyIWT1f0i", 0, "Photos");

  const insertMessage = db.prepare(`
    INSERT INTO messages (sender, content, timestamp, memory_id)
    VALUES (?, ?, ?, ?)
  `);
  insertMessage.run("Me", "The sunset was absolutely breathtaking today. Need to remember this spot for the next trip.", "14:35 PM", 1);
  insertMessage.run("Sarah", "So glad we caught it! The colors are insane.", "14:40 PM", 1);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/memories", (req, res) => {
    const memories = db.prepare("SELECT * FROM memories WHERE is_archived = 0").all();
    res.json(memories);
  });

  app.get("/api/memories/favorites", (req, res) => {
    const memories = db.prepare("SELECT * FROM memories WHERE is_favorite = 1 AND is_archived = 0").all();
    res.json(memories);
  });

  app.get("/api/memories/archived", (req, res) => {
    const memories = db.prepare("SELECT * FROM memories WHERE is_archived = 1").all();
    res.json(memories);
  });

  app.get("/api/memories/:id", (req, res) => {
    const memory = db.prepare("SELECT * FROM memories WHERE id = ?").get(req.params.id) as object;
    const messages = db.prepare("SELECT * FROM messages WHERE memory_id = ?").all(req.params.id);
    res.json({ ...memory, messages });
  });

  app.get("/api/messages", (req, res) => {
    const messages = db.prepare("SELECT * FROM messages").all();
    res.json(messages);
  });

  app.get("/api/storage", (req, res) => {
    res.json({
      used: 12.8,
      total: 15,
      breakdown: {
        photos: 425,
        videos: 650,
        docs: 85,
        chat: 12,
        misc: 25
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
