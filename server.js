require('dotenv').config();

const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distPath = path.join(__dirname, 'frontend', 'dist');
const indexPath = path.join(distPath, 'index.html');

// ─── Security & Core Middleware ─────────────────────────────
app.disable('x-powered-by');
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Constant-time string comparison using SHA-256 digests so lengths never leak
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// ─── Required Service Endpoints ─────────────────────────────

// GET /
// - Browser document navigation (Accept: text/html) -> serves React frontend when built
// - API / CLI clients (Accept: application/json or */*) -> returns Hello, world!
app.get('/', (req, res) => {
  const accept = req.headers.accept || '';
  const wantsHtml = accept.includes('text/html');

  if (wantsHtml && fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }

  if (accept.includes('application/json')) {
    return res.status(200).json({ message: 'Hello, world!' });
  }

  return res.status(200).type('text/plain').send('Hello, world!');
});

// GET /secret
// Protected by HTTP Basic Authentication using USERNAME & PASSWORD env vars
app.get('/secret', (req, res) => {
  const expectedUser = process.env.USERNAME;
  const expectedPass = process.env.PASSWORD;
  const secretMessage = process.env.SECRET_MESSAGE;

  if (!expectedUser || !expectedPass || !secretMessage) {
    return res.status(503).json({
      error: 'Service credentials or secret message are not configured on the server.',
    });
  }

  const sendUnauthorized = (message) => {
    // Avoid triggering browser-native auth dialogs when called from the UI playground
    if (!req.headers['x-playground-client']) {
      res.set('WWW-Authenticate', 'Basic realm="NODE//DEPLOY Restricted"');
    }
    return res.status(401).json({ error: message });
  };

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return sendUnauthorized('Authentication required. Supply HTTP Basic credentials.');
  }

  const base64Credentials = authHeader.slice(6).trim();
  if (!base64Credentials) {
    return sendUnauthorized('Malformed Authorization header.');
  }

  let decoded;
  try {
    decoded = Buffer.from(base64Credentials, 'base64').toString('utf-8');
  } catch {
    return sendUnauthorized('Invalid Base64 credentials.');
  }

  const separatorIndex = decoded.indexOf(':');
  if (separatorIndex === -1) {
    return sendUnauthorized('Invalid Basic Auth credential format.');
  }

  const suppliedUser = decoded.slice(0, separatorIndex);
  const suppliedPass = decoded.slice(separatorIndex + 1);

  const userMatches = safeEqual(suppliedUser, expectedUser);
  const passMatches = safeEqual(suppliedPass, expectedPass);

  if (userMatches && passMatches) {
    return res.status(200).json({
      authenticated: true,
      message: secretMessage,
    });
  }

  return sendUnauthorized('Invalid credentials.');
});

// ─── Health & Operational Endpoints ─────────────────────────

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'node-deploy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/status', (req, res) => {
  res.status(200).json({
    app: 'node-deploy',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    port: PORT,
    nodeVersion: process.version,
    uptime: Math.floor(process.uptime()),
  });
});

// ─── Static Frontend Hosting ────────────────────────────────

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath, { index: false }));
}

// SPA fallback for frontend browser routes
app.get('*', (req, res) => {
  const accept = req.headers.accept || '';
  if (accept.includes('text/html') && fs.existsSync(indexPath)) {
    return res.sendFile(indexPath);
  }
  return res.status(404).json({ error: 'Endpoint not found' });
});

// ─── Server Startup & Graceful Shutdown ─────────────────────

const server = app.listen(PORT, () => {
  console.log(`\n  NODE//DEPLOY service listening on port ${PORT} (${process.env.NODE_ENV || 'development'})\n`);
});

function shutdown(signal) {
  console.log(`\nReceived ${signal}. Closing HTTP server gracefully...`);
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });
  setTimeout(() => {
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

module.exports = { app, server };
