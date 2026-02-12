import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import morgan from "morgan";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json());

// File-based data store
const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "members.json");
const paymentsFile = path.join(dataDir, "payments.json");

function ensureDataFile() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir);
    }
    if (!fs.existsSync(dataFile)) {
      fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
    }
    if (!fs.existsSync(paymentsFile)) {
      fs.writeFileSync(paymentsFile, JSON.stringify([], null, 2));
    }
  } catch (err) {
    console.error("Failed to initialize data store:", err);
  }
}

function readMembers() {
  try {
    const raw = fs.readFileSync(dataFile, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read members:", err);
    return [];
  }
}

function writeMembers(members) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(members, null, 2));
    return true;
  } catch (err) {
    console.error("Failed to write members:", err);
    return false;
  }
}

function readPayments() {
  try {
    const raw = fs.readFileSync(paymentsFile, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read payments:", err);
    return [];
  }
}

function writePayments(payments) {
  try {
    fs.writeFileSync(paymentsFile, JSON.stringify(payments, null, 2));
    return true;
  } catch (err) {
    console.error("Failed to write payments:", err);
    return false;
  }
}

ensureDataFile();

// Compute next numeric ID based on existing member IDs
function getNextNumericId() {
  const members = readMembers();
  let maxId = 0;
  for (const m of members) {
    const n = Number(m.id);
    if (Number.isInteger(n) && n > maxId) maxId = n;
  }
  return maxId + 1;
}

// Normalize any non-numeric IDs to numeric sequential values
function normalizeIds() {
  const members = readMembers();
  let nextId = 1;
  // Determine starting nextId based on existing numeric IDs
  for (const m of members) {
    const n = Number(m.id);
    if (Number.isInteger(n) && n >= nextId) nextId = n + 1;
  }
  let changed = false;
  for (const m of members) {
    const n = Number(m.id);
    if (!Number.isInteger(n)) {
      m.id = nextId++;
      changed = true;
    }
  }
  if (changed) {
    writeMembers(members);
    console.log("Normalized member IDs to numeric sequence");
  }
}

// Run normalization at startup
normalizeIds();

// --- Validation helpers ---
function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isValidEmail(v) {
  if (!isNonEmptyString(v)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function isValidPhone(v) {
  if (v === undefined || v === null || v === "") return true; // optional
  if (typeof v !== "string") return false;
  const s = v.trim();
  // Require country code with +, optionally wrapped in parentheses, then digits with optional spaces/dashes.
  // Examples: +1431-294-4005, +1 431-294-4005, (+1)431-294-4005
  const re = /^(?:\(\+\d{1,3}\)|\+\d{1,3})[\s-]?\d{1,4}(?:[\s-]?\d{2,4}){2,4}$/;
  return re.test(s);
}

// Basic profanity screening (lightweight)
const PROFANE_WORDS = [
  // Minimal set; can be extended or replaced with a library
  "ass",
  "bastard",
  "bitch",
  "bloody",
  "bollocks",
  "bugger",
  "crap",
  "cunt",
  "damn",
  "dick",
  "fuck",
  "goddamn",
  "motherfucker",
  "prick",
  "piss",
  "shit",
  "slut",
  "whore",
  "crazy",
  "dammit",
  "damn",
  "douche",
  "dumbass",
  "idiot",
  "jerk",
  "moron",
  "nonsense",
  "screwup",
  
];
function containsProfanity(text) {
  if (typeof text !== "string" || !text) return false;
  const lower = text.toLowerCase();
  return PROFANE_WORDS.some((w) => new RegExp(`\\b${w}\\b`, "i").test(lower));
}

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "The Stone Church Winnipeg API running",
    endpoints: ["/members", "/register"],
  });
});

// GET all members
app.get("/members", (req, res) => {
  const members = readMembers();
  res.json(members);
});

// GET single member by id
app.get("/members/:id", (req, res) => {
  const { id } = req.params;
  const members = readMembers();
  const member = members.find((m) => String(m.id) === String(id));
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.json(member);
});

// POST register member
app.post("/register", (req, res) => {
  const { name, email, phone, message } = req.body || {};

  if (!isNonEmptyString(name)) {
    return res.status(400).json({ error: "Name is required" });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: "Valid email is required" });
  }
  if (!isValidPhone(phone)) {
    return res.status(400).json({
      error: "Phone must include a country code, e.g. (+1)431-294-4005",
    });
  }
  const trimmedMessage = typeof message === "string" ? message.trim() : "";
  if (containsProfanity(trimmedMessage)) {
    return res
      .status(400)
      .json({ error: "Please remove inappropriate language from the message" });
  }
  if (trimmedMessage.length > 1000) {
    return res.status(400).json({ error: "Message is too long (max 1000)" });
  }

  const member = {
    id: getNextNumericId(),
    name: name.trim(),
    email: email.trim(),
    phone: (phone || "").trim(),
    message: trimmedMessage,
    createdAt: new Date().toISOString(),
  };

  // Persist
  const members = readMembers();
  members.push(member);
  const ok = writeMembers(members);
  if (!ok) {
    return res.status(500).json({ error: "Failed to save member" });
  }
  res.status(201).json({ message: "Member registered successfully", member });
});

// Create payment (demo; do not use for real card data in production)
app.post("/payments", (req, res) => {
  const { nameOnCard, cardNumber, expiry, cvv, amount } = req.body || {};
  if (!isNonEmptyString(nameOnCard)) {
    return res.status(400).json({ error: "Name on card is required" });
  }
  // Accept grouped digits with spaces (e.g., "5555 5555 5555 5555") or plain digits
  if (!isNonEmptyString(cardNumber)) {
    return res.status(400).json({ error: "Card number is required" });
  }
  const cleanedCard = cardNumber.replace(/\s+/g, "").trim();
  if (!/^\d{12,19}$/.test(cleanedCard)) {
    return res
      .status(400)
      .json({ error: "Card number must be 12-19 digits (spaces allowed)" });
  }
  // Expiry can be MM/YY, MM/YYYY, or MMYY (e.g., 11/24 or 1124)
  if (!isNonEmptyString(expiry)) {
    return res.status(400).json({ error: "Expiry is required" });
  }
  const expiryStr = expiry.trim();
  const expiryOk =
    /^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/.test(expiryStr) ||
    /^(0[1-9]|1[0-2])\d{2}$/.test(expiryStr);
  if (!expiryOk) {
    return res
      .status(400)
      .json({ error: "Expiry must be MM/YY, MM/YYYY, or MMYY" });
  }
  if (!isNonEmptyString(cvv) || !/^\d{3,4}$/.test(cvv.trim())) {
    return res.status(400).json({ error: "CVV must be 3-4 digits" });
  }
  const parsedAmount = Number(amount);
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    return res.status(400).json({ error: "Amount must be a positive number" });
  }
  const payment = {
    id: Date.now(),
    nameOnCard: nameOnCard.trim(),
    cardNumber: cleanedCard,
    expiry: expiryStr,
    cvv: cvv.trim(),
    amount: parsedAmount,
    createdAt: new Date().toISOString(),
  };
  const payments = readPayments();
  payments.push(payment);
  const ok = writePayments(payments);
  if (!ok) return res.status(500).json({ error: "Failed to save payment" });
  res.status(201).json({
    message: "Payment saved",
    payment: { id: payment.id, createdAt: payment.createdAt },
  });
});

// List payments (for admin/testing)
app.get("/payments", (req, res) => {
  const payments = readPayments();
  res.json(
    payments.map((p) => ({
      id: p.id,
      nameOnCard: p.nameOnCard,
      amount: p.amount,
      createdAt: p.createdAt,
    }))
  );
});

// UPDATE member by id
app.put("/members/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone, message } = req.body || {};
  const members = readMembers();
  const idx = members.findIndex((m) => String(m.id) === String(id));
  if (idx === -1) return res.status(404).json({ error: "Member not found" });

  // Only update provided fields
  const updates = {};
  if (name !== undefined) {
    if (!isNonEmptyString(name)) {
      return res.status(400).json({ error: "Name must be non-empty" });
    }
    updates.name = name.trim();
  }
  if (email !== undefined) {
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Email must be valid" });
    }
    updates.email = email.trim();
  }
  if (phone !== undefined) {
    if (!isValidPhone(phone)) {
      return res.status(400).json({
        error: "Phone must include a country code, e.g. (+1)431-294-4005",
      });
    }
    updates.phone = phone.trim();
  }
  if (message !== undefined) {
    const trimmedMessage = typeof message === "string" ? message.trim() : "";
    if (containsProfanity(trimmedMessage)) {
      return res
        .status(400)
        .json({
          error: "Please remove inappropriate language from the message",
        });
    }
    if (trimmedMessage.length > 1000) {
      return res.status(400).json({ error: "Message is too long (max 1000)" });
    }
    updates.message = trimmedMessage;
  }

  members[idx] = {
    ...members[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  const ok = writeMembers(members);
  if (!ok) return res.status(500).json({ error: "Failed to update member" });
  res.json({ message: "Member updated", member: members[idx] });
});

// Fallback 404
app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
