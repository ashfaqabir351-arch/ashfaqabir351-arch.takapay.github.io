// Writes capacitor.config.json (+ www/error.html) for the Taka Pay Android app.
// SERVER_URL is the address of YOUR Taka Pay server, e.g. https://your-name.ngrok-free.dev
const fs = require('fs'), path = require('path');
let u = (process.env.SERVER_URL || '').trim();
try { u = new URL(/^https?:\/\//i.test(u) ? u : 'https://' + u).origin; } catch (e) { u = ''; }
if (!u) { console.error('SERVER_URL is missing or not a valid address, e.g. https://your-name.ngrok-free.dev'); process.exit(1); }
const cfg = {
  appId: 'com.takapay.app', appName: 'Taka Pay', webDir: 'www',
  server: { url: u, androidScheme: 'https', cleartext: u.startsWith('http://'), allowNavigation: [new URL(u).host], errorPath: 'error.html' },
  // A non-standard user agent makes ngrok's free notice page step aside.
  android: { overrideUserAgent: 'TakaPayApp/1.0 (Linux; Android)', backgroundColor: '#0E5A4E' }
};
fs.writeFileSync(path.join(__dirname, 'capacitor.config.json'), JSON.stringify(cfg, null, 2));
fs.writeFileSync(path.join(__dirname, 'www', 'error.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Taka Pay</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0E5A4E;color:#fff;font:16px/1.5 sans-serif;text-align:center;padding:24px}p{opacity:.85;max-width:300px;margin:8px auto 22px}button{background:#F2B33D;color:#14231F;border:0;border-radius:14px;padding:14px 28px;font:inherit;font-weight:700}</style></head>
<body><main><h1>Can't reach the server</h1><p>Make sure the computer running Taka Pay is on, the server window is open, and this phone has internet.</p><button onclick="location.replace(${JSON.stringify(u)})">Try again</button></main></body></html>`);
console.log('Server address baked into the app: ' + u);
