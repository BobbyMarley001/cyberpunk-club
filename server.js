import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/greeting", (req, res) => {
  const time = new Date().toLocaleTimeString();
  const messages = [
    "⚡ Welcome to the Club, Hacker!",
    "💀 Access Granted. Welcome Back.",
    "🔮 System Online — Enjoy the Night.",
    "🌃 Welcome to Neon City."
  ];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  res.json({ message: randomMessage, time });
});

app.listen(3000, () => console.log("🚀 Cyberpunk Club running on http://localhost:3000"));
