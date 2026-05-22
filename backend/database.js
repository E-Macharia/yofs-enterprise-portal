import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

// Ensure database data folder exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Generic file reading/writing utility
const readJSONFile = (filename, defaultValue = []) => {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
    return defaultValue;
  }
  try {
    const rawData = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error(`Error reading database file: ${filename}, rebuilding...`, error);
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
    return defaultValue;
  }
};

const writeJSONFile = (filename, data) => {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const database = {
  // --- USER AUTHENTICATION METRICS ---
  getUsers: () => readJSONFile('users.json', []),
  
  saveUser: (user) => {
    const users = readJSONFile('users.json', []);
    const existing = users.find(u => u.email === user.email);
    if (existing) return false; // Already exists
    
    users.push(user);
    writeJSONFile('users.json', users);
    return true;
  },

  findUserByEmail: (email) => {
    const users = readJSONFile('users.json', []);
    return users.find(u => u.email === email) || null;
  },

  // --- CONSULTATION SCHEDULER ---
  getBookings: () => readJSONFile('bookings.json', []),
  
  saveBooking: (booking) => {
    const bookings = readJSONFile('bookings.json', []);
    const id = 'BKG-' + Math.floor(Math.random() * 90000 + 10000);
    const newBooking = { id, ...booking, createdAt: new Date().toISOString() };
    bookings.push(newBooking);
    writeJSONFile('bookings.json', bookings);
    return newBooking;
  },

  // --- SUPPORT TICKETS ---
  getTickets: (email) => {
    const tickets = readJSONFile('tickets.json', []);
    if (!email) return tickets;
    return tickets.filter(t => t.clientEmail === email);
  },

  saveTicket: (ticket) => {
    const tickets = readJSONFile('tickets.json', []);
    const id = 'TCK-' + Math.floor(Math.random() * 90000 + 10000);
    const newTicket = { id, ...ticket, createdAt: new Date().toISOString(), status: 'Pending Verification' };
    tickets.push(newTicket);
    writeJSONFile('tickets.json', tickets);
    return newTicket;
  }
};
