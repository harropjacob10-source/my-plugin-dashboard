/**
 * Jake's Plugin Dashboard - Proxy Server
 * Serves the custom light-mode frontend and proxies all API calls
 * to the Claude Code Plugin server (localhost:3336).
 *
 * Usage:
 *   1. Start the plugin server: npx claude-code-templates@latest --plugins
 *   2. In a new terminal: node server.js
 *   3. Open http://localhost:4445
 */

const http = require('http');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');
const express = require('express');

const PORT = 4445;
const UPSTREAM = 'http://localhost:3336';
const SRC = path.join(__dirname, 'src');

const app = express();

// Serve our custom frontend
app.use(express.static(SRC));

// Proxy all API calls to the upstream plugin server
app.use('/api', createProxyMiddleware({ target: UPSTREAM, changeOrigin: true }));
app.use('/ws',  createProxyMiddleware({ target: UPSTREAM, changeOrigin: true, ws: true }));

// Fallback to index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(SRC, 'index.html'));
});

const server = http.createServer(app);

server.on('upgrade', (req, socket, head) => {
    const proxy = createProxyMiddleware({ target: UPSTREAM, changeOrigin: true, ws: true });
    proxy.upgrade(req, socket, head);
});

server.listen(PORT, () => {
    console.log(`\n  Jake's Plugin Dashboard running at http://localhost:${PORT}\n`);
    console.log(`  Proxying API + WebSocket to ${UPSTREAM}`);
    console.log(`  Make sure the plugin server is running first:\n`);
    console.log(`    npx claude-code-templates@latest --plugins\n`);
});
