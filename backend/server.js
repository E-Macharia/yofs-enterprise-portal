import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';
import { database } from './database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads folder exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Setup Multer Storage for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext);
    cb(null, `${basename}-${Date.now()}${ext}`);
  }
});
const upload = multer({ storage });

// --- AUTH REGISTRY GATEWAYS ---

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Validation failed. All inputs are required.' });
  }

  const success = database.saveUser({ name, email, password });
  if (!success) {
    return res.status(400).json({ message: 'User gateway access already registered under this email.' });
  }

  res.status(201).json({ name, email });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and gateway password are required.' });
  }

  const user = database.findUserByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials. Gateway link rejected.' });
  }

  res.json({ name: user.name, email: user.email });
});

// --- CONSULTATION SCHEDULER ---

app.post('/api/booking', (req, res) => {
  const { clientName, clientEmail, serviceType, bookingDate, bookingTime, notes } = req.body;
  if (!clientName || !clientEmail || !serviceType || !bookingDate || !bookingTime) {
    return res.status(400).json({ message: 'Validation failed. Schedule inputs incomplete.' });
  }

  const newBooking = database.saveBooking({ clientName, clientEmail, serviceType, bookingDate, bookingTime, notes });
  res.status(201).json(newBooking);
});

// --- TECHNICAL TICKETS HUB ---

app.get('/api/tickets', (req, res) => {
  const { email } = req.query;
  const tickets = database.getTickets(email);
  res.json(tickets);
});

app.post('/api/tickets', (req, res) => {
  const { clientEmail, title, category, priority, description } = req.body;
  if (!clientEmail || !title || !category || !priority || !description) {
    return res.status(400).json({ message: 'Validation failed. Ticket parameters incomplete.' });
  }

  const newTicket = database.saveTicket({ clientEmail, title, category, priority, description });
  res.status(201).json(newTicket);
});

// --- GIDI COGNITIVE CHAT ROUTER ---

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ message: 'Request parameters invalid.' });
  }

  const msg = message.toLowerCase();
  let reply = '';
  let action = null;

  // Pattern Matching Router Logic
  if (msg.includes('fiber') || msg.includes('cabling') || msg.includes('optic')) {
    reply = 'YOFS is a leading provider of structured fiber cabling. We deploy single-mode and multi-mode fiber backbones for campuses, datacenters, and corporate offices with high-density splicing and full OTDR validation. Would you like me to guide you to our consultation portal to discuss physical routing?';
    action = 'book';
  } else if (msg.includes('cloud') || msg.includes('host') || msg.includes('server') || msg.includes('vps')) {
    reply = 'Our cloud infrastructure division deploys redundant virtual servers (VPS) and custom Kubernetes clusters across public (AWS, Azure) and private environments. We handle complete operating system tuning, containerized setups, and geographic backups. Let me know if you would like to book a server installation consultation.';
    action = 'book';
  } else if (msg.includes('security') || msg.includes('hack') || msg.includes('incident') || msg.includes('cyber')) {
    reply = 'YOFS Cybersecurity protocols implement multi-layer zero-trust networks, SIEM telemetry, and continuous threat deflector firewalls. Our emergency Incident Response team can contain active ransomware or breaches in under an hour. Would you like to schedule a zero-trust network audit?';
    action = 'book';
  } else if (msg.includes('book') || msg.includes('schedule') || msg.includes('consult')) {
    reply = 'Excellent choice. I can help guide you to our secure Scheduler portal. Simply click the button below or fill out the dates to secure a video consultation session with our systems architecture team.';
    action = 'book';
  } else if (msg.includes('ticket') || msg.includes('error') || msg.includes('bug') || msg.includes('support')) {
    reply = 'I understand you are experiencing a system concern. You can log into our Client Support Portal to submit a priority ticket, and our team will patch the issue within our SLA commitments. Click below to view the support portal.';
    action = 'ticket';
  } else if (msg.includes('human') || msg.includes('live') || msg.includes('representative') || msg.includes('operator')) {
    reply = 'Routing protocol initiated. I am transferring this session context directly to a live YOFS network engineer at our communications hub. They will connect on the WhatsApp desk or email shortly.';
  } else {
    reply = 'I have analyzed your query. YOFS provides premium IT, Telecommunications, Cloud Computing, AI Automation, Cybersecurity, R&D, and Data Analytics. Could you please specify which domain you would like to review, or would you like to schedule a general consultation?';
  }

  res.json({ reply, action });
});

// Mock file upload analyzer
app.post('/api/upload-mock', (req, res) => {
  const { filename } = req.body;
  res.json({
    reply: `I have parsed your uploaded file "${filename}". I detected structural IT configuration logs. I have cached this documentation into your client dashboard and forwarded it to our consulting engineers for review.`
  });
});

// File upload receiver
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }
  res.json({
    message: 'File cached successfully.',
    filename: req.file.filename,
    originalName: req.file.originalname
  });
});

app.listen(PORT, () => {
  console.log(`YOFS Express server operational on http://localhost:${PORT}`);
});
