import express from "express";
import { rateLimit, ipKeyGenerator } from "express-rate-limit";
import dotenv from "dotenv";
import cors from "cors";
import axios from "axios";
import mongoose from "mongoose";
import Message from "./models/Message.js";
import Like from "./models/Like.js";
import Comments from "./models/Comments.js";
import notifyYou, { type Notification } from "./notifyYou.js";

dotenv.config();

const app = express();
const MONGO_URI = process.env.MONGO_URI;

app.use(
  cors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      const allowedOrigins = [
        "http://localhost:5173",
        "https://my-web-portfolio-one-peach.vercel.app",
        "https://my-web-portfolio-xnsl.onrender.com"
      ];
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json({ limit: "20kb" }));

// Cloudflare (in front of Render) sets cf-connecting-ip itself, so visitors can't fake it.
const limitPerVisitor = (limit: number) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    keyGenerator: (req) => ipKeyGenerator(req.get("cf-connecting-ip") || req.ip || "unknown"),
    message: { error: "Too many requests. Please try again later." },
  });

const searchLimit = limitPerVisitor(30);
const likeLimit = limitPerVisitor(30);
const formLimit = limitPerVisitor(10);

// Trimmed text, or null when it isn't text or is too long.
const cleanText = (value: unknown, maxLength: number) => {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length <= maxLength ? text : null;
};

// The message is already saved, so a failed or slow email must not fail the request.
const notifyInBackground = (msg: Notification) => {
  notifyYou(msg).catch((error) => console.error("Email notification failed:", error));
};

app.use((req, res, next) => {
  const ua = req.headers['user-agent'];
  if (/bot|crawl|spider|slurp/i.test(ua || '')) {
    console.log('Bot detected:', ua);
    return next();
  }
  next();
});


app.get("/api/search", searchLimit, async (req, res): Promise<void> => {
  const q = cleanText(req.query.q, 200);
  const hasLocation = req.headers['x-vercel-ip-city'] || req.headers['x-forwarded-for'];
const ua = req.headers['user-agent'];
const looksBot = /bot|crawl|spider|slurp/i.test(ua || '');

const isUserTriggered = req.headers['x-user-search'] === "true";

  if (!isUserTriggered) {if (!isUserTriggered || !hasLocation || looksBot) {
    res.status(403).json({ error: "Blocked automatic search" });
  return;
}
    res.status(403).json({ error: "Blocked automatic call"});
    return;
  }

  if (!q) {
    res.status(400).json({ error: "Query required"});
    return;
  }

  if (q === "test") {
  res.status(403).json({ error: "Blocked test query" });
  return;
}

  try {
    const response = await axios.get(`https://serpapi.com/search.json`, {
      params: {
        q,
        location: "Austin, Texas, United States",
        hl: "en",
        gl: "us",
        google_domain: "google.com",
        api_key: process.env.SERP_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    // Log only the message: the full error includes the SerpAPI key.
    console.error("Search failed:", error instanceof Error ? error.message : "unknown error");
    res.status(500).json({ error: "Search failed" });
  }
});

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((error) => {
  console.error("Mongo connection error", error); 
  process.exit(1);
});

app.post("/api/message", formLimit, async (req, res) => {
  const name = cleanText(req.body?.name, 100);
  const email = cleanText(req.body?.email, 254);
  const subject = cleanText(req.body?.subject ?? "", 200);
  const message = cleanText(req.body?.message, 5000);

  if (!name || !email || subject === null || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ success: false, message: "Please check your details and try again." });
    return;
  }

  try {
    const newMsg = new Message({ name, email, subject, message });
    await newMsg.save();
    notifyInBackground({ name, email, subject, message });
    res.status(201).json({ success: true, message: "Message received!"});
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ success: false, message: "Error saving message" });
  }
});

app.post("/api/like", likeLimit, async (req, res) => {
  const userId = cleanText(req.body?.userId, 64);
  const name = cleanText(req.body?.name, 50);
  if (!userId) {
    res.status(400).json({ message: "Missing visitor id" });
    return;
  }

  let likeDoc = await Like.findOne();
  if (!likeDoc) likeDoc = new Like({ users: [] });

  if (!Array.isArray(likeDoc.users)) likeDoc.users = [];

  const alreadyLiked = likeDoc.users.includes(userId);

  if (alreadyLiked) {
    likeDoc.users = likeDoc.users.filter(id => id !== userId);
    likeDoc.visitors = likeDoc.visitors.filter(v => v.userId !== userId);
  } else {
    likeDoc.users.push(userId);
    if (name) likeDoc.visitors.push({ userId, name });
  }
  likeDoc.count = likeDoc.users.length;

  await likeDoc.save();
  res.json({ liked: !alreadyLiked, count: likeDoc.users.length });
});


app.get("/api/like", async (req, res) => {
  try {
    const like = await Like.findOne();
    res.json({ count: like?.users.length || 0 });
  } catch (error) {
    console.error("Error fetching likes:", error);
    res.status(500).json({ message: "Error fetching likes" });
  }
});

app.post("/api/comment", formLimit, async (req, res) => {
  const message = cleanText(req.body?.message, 5000);
  const name = cleanText(req.body?.name, 50) || undefined;
  const userId = cleanText(req.body?.userId, 64) || undefined;

  if (!message) {
    res.status(400).json({ message: "Please write a comment." });
    return;
  }

  try {
    const newComment = new Comments({ message, name, userId, createdAt: new Date() });
    await newComment.save();
    notifyInBackground({ name, message });

    res.status(201).json({ success: true, message: "Comment saved" });
  } catch (error) {
    console.error("Error saving comment:", error);
    res.status(500).json({ message: "Error saving comment" });
  }
});

const PORT = Number(process.env.PORT) || 8080;
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
