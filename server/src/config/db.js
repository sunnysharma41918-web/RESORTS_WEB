const mongoose = require('mongoose');
const dns = require('dns');

// Disable 10s query buffering so routes fail fast if MongoDB is disconnected
mongoose.set('bufferCommands', false);

// Fix for Windows DNS resolution for MongoDB SRV records
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore if not supported
}

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('\x1b[31m✖ MongoDB Connection Error: MONGODB_URI is not defined in environment variables.\x1b[0m');
      return null;
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });

    console.log(`\x1b[32m✔ MongoDB Connected: ${conn.connection.host} (${conn.connection.name})\x1b[0m`);
    return conn;
  } catch (error) {
    console.warn(`\x1b[33mℹ MongoDB unavailable (${error.message}) — using persistent local JSON store (server/src/data/db.json).\x1b[0m`);
    return null;
  }
};

module.exports = connectDB;
