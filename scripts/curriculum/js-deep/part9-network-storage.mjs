import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART9_NETWORK_STORAGE = {
  "formdata": deep(
    34,
    "FormData collects form fields and files into a body you can POST with fetch — no manual string building. This lesson covers building FormData from forms, appending fields, and uploading files.",
    [
      "Create FormData from a form element or manually with append",
      "POST multipart data with fetch and FormData body",
      "Read file inputs and append File objects",
      "Know when FormData beats JSON.stringify",
    ],
    {
      whatIs: `**FormData** is a key-value container for sending form fields and files over HTTP.

\`\`\`javascript
// From an existing <form>
const form = document.querySelector('#upload-form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  console.log(data.get('email')); // field named email

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: data, // browser sets Content-Type with boundary
  });
});
\`\`\`

### Manual FormData

\`\`\`javascript
const fd = new FormData();
fd.append('name', 'Alice');
fd.append('avatar', fileInput.files[0]); // File from <input type="file">

for (const [key, value] of fd.entries()) {
  console.log(key, value);
}
\`\`\`

**Do not** set \`Content-Type: application/json\` when body is FormData — the browser adds the correct multipart boundary.`,
      whyUse: "File uploads, profile images, contact forms with attachments. Matches how HTML forms work natively.",
      whenToUse: "**FormData** when sending files or mixed field types. **JSON** for pure API payloads without files.",
      steps: [
        { title: "Form → FormData", body: "new FormData(form) auto-collects named inputs." },
        { title: "append fields", body: "fd.append('key', value) — strings, Blobs, Files." },
        { title: "fetch POST", body: "body: fd, no manual Content-Type header." },
        { title: "File input", body: "input.files[0] is a File object — append it." },
        { title: "Debug entries", body: "Loop fd.entries() to verify before send." },
      ],
      example: `\`\`\`javascript
async function uploadAvatar(file) {
  const fd = new FormData();
  fd.append('avatar', file);
  fd.append('userId', '42');

  const res = await fetch('/api/avatar', { method: 'POST', body: fd });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}
\`\`\``,
      realWorld: "Instagram photo upload. Job application PDFs. Any multipart POST in Rails, Express, or Django backends.",
      commonMistakes: `1. **JSON.stringify FormData** — wrong; pass FormData directly
2. **Setting Content-Type manually** — breaks multipart boundary
3. **Forgetting name on inputs** — FormData skips unnamed fields
4. **Empty file input** — check files.length before append`,
      tryIt: `Build a form with name + file input. On submit, preventDefault, log all FormData entries to console.`,
      quiz: quiz5([
        q("FormData body with fetch should…", ["Use JSON.stringify", "Be passed directly as body", "Use GET only", "Set text/css header"], 1),
        q("fd.append accepts…", ["Only strings", "Strings, Blobs, and Files", "Only numbers", "CSS classes"], 1),
        q("new FormData(form) collects…", ["Only buttons", "Named form fields", "CSS rules", "Git commits"], 1),
      ]),
    }
  ),

  "fetch-download-progress": deep(
    32,
    "fetch does not expose download progress on response.json() — you must read the body as a ReadableStream and count bytes. This lesson shows how to build a progress bar for large downloads.",
    [
      "Read response.body as a ReadableStream",
      "Track bytes received vs Content-Length header",
      "Update UI with percentage during download",
      "Handle missing Content-Length gracefully",
    ],
    {
      whatIs: `**fetch** resolves when headers arrive — not when the full body downloads. For progress, stream the body:

\`\`\`javascript
async function fetchWithProgress(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status);

  const total = Number(res.headers.get('Content-Length')) || 0;
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (total) onProgress(Math.round((received / total) * 100));
  }

  const blob = new Blob(chunks);
  return blob;
}
\`\`\`

| Step | What happens |
|------|--------------|
| fetch(url) | Headers arrive — status known |
| res.body.getReader() | Stream chunks as they download |
| reader.read() | Each chunk is Uint8Array bytes |

**Upload progress** is harder — fetch has no built-in upload progress; XMLHttpRequest still wins for that.`,
      whyUse: "Large file downloads, video assets, export CSVs — users need feedback that something is happening.",
      whenToUse: "**Stream + byte count** for download progress. **response.json()** when file is small and progress unnecessary.",
      steps: [
        { title: "Check Content-Length", body: "res.headers.get('Content-Length') — may be missing on chunked encoding." },
        { title: "getReader", body: "res.body.getReader() returns stream reader." },
        { title: "read loop", body: "Accumulate chunks until done: true." },
        { title: "Calculate %", body: "received / total * 100 — cap at 100." },
        { title: "Assemble Blob", body: "new Blob(chunks) for binary or text decode." },
      ],
      example: `\`\`\`javascript
const bar = document.querySelector('#progress');
await fetchWithProgress('/api/export.csv', (pct) => {
  bar.style.width = pct + '%';
  bar.textContent = pct + '%';
});
\`\`\``,
      realWorld: "npm package download UIs. Video streaming buffers. Dashboard export buttons with spinners.",
      commonMistakes: `1. **Expecting progress from res.json()** — body consumed in one shot
2. **Assuming Content-Length always exists** — show indeterminate bar if missing
3. **Not handling stream errors** — wrap read loop in try/catch
4. **Memory on huge files** — consider writing chunks to disk APIs instead of holding all`,
      tryIt: `Simulate progress: loop 10 fake chunks with setTimeout, update a div width 0→100%.`,
      quiz: quiz5([
        q("Download progress requires reading…", ["response.json() only", "response.body as a stream", "document.cookie", "localStorage"], 1),
        q("Content-Length header gives…", ["CSS color", "Total bytes expected", "Git branch", "DOM tree"], 1),
        q("reader.read() returns chunks as…", ["Strings always", "Uint8Array in value", "Promises only", "CSS rules"], 1),
      ]),
    }
  ),

  "fetch-abort": deep(
    30,
    "AbortController lets you cancel an in-flight fetch — essential for search-as-you-type, route changes, and timeout guards. This lesson wires signal through fetch and handles AbortError.",
    [
      "Create AbortController and pass signal to fetch",
      "Call controller.abort() to cancel the request",
      "Catch AbortError separately from network errors",
      "Reuse pattern for timeouts and component unmount",
    ],
    {
      whatIs: `**AbortController** provides a \`signal\` that tells fetch to stop:

\`\`\`javascript
const controller = new AbortController();

fetch('/api/search?q=react', { signal: controller.signal })
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => {
    if (err.name === 'AbortError') {
      console.log('Request cancelled — expected');
    } else {
      console.error(err);
    }
  });

// Cancel anytime — user typed new query, navigated away
controller.abort();
\`\`\`

### Timeout pattern

\`\`\`javascript
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 5000);

try {
  const res = await fetch(url, { signal: controller.signal });
  clearTimeout(timeout);
} catch (err) {
  if (err.name === 'AbortError') throw new Error('Timed out');
  throw err;
}
\`\`\`

One controller aborts all fetches sharing its signal.`,
      whyUse: "Prevent stale search results. Cancel on React useEffect cleanup. Avoid race conditions when fast user clicks.",
      whenToUse: "**AbortController** every time a component starts fetch that might outlive the component. **New controller** per request for independent cancel.",
      steps: [
        { title: "Create controller", body: "const c = new AbortController() per request." },
        { title: "Pass signal", body: "fetch(url, { signal: c.signal })." },
        { title: "abort()", body: "c.abort() — fetch rejects with AbortError." },
        { title: "Filter AbortError", body: "Don't show error toast for intentional cancel." },
        { title: "Cleanup", body: "React: return () => controller.abort() from useEffect." },
      ],
      example: `\`\`\`javascript
let searchController = null;

async function search(q) {
  searchController?.abort();
  searchController = new AbortController();

  const res = await fetch('/api/search?q=' + encodeURIComponent(q), {
    signal: searchController.signal,
  });
  return res.json();
}
\`\`\``,
      realWorld: "GitHub typeahead. Google Maps pan cancel. TanStack Query cancels via AbortSignal internally.",
      commonMistakes: `1. **Treating AbortError as failure** — often expected
2. **Reusing aborted controller** — create fresh one per fetch
3. **No abort on unmount** — setState on unmounted component warning
4. **Forgetting clearTimeout** — timeout fires after success`,
      tryIt: `Start fetch to slow API, button calls abort() before it finishes. Log AbortError in catch.`,
      quiz: quiz5([
        q("AbortController signal is passed via…", ["headers only", "fetch options signal", "JSON body", "CSS class"], 1),
        q("controller.abort() causes fetch to…", ["Return null silently", "Reject with AbortError", "Retry forever", "Parse JSON"], 1),
        q("AbortError usually means…", ["Server 500", "Request was cancelled", "Invalid CSS", "Syntax error"], 1),
      ]),
    }
  ),

  "fetch-cross-origin": deep(
    34,
    "Browsers block JavaScript from reading cross-origin responses unless the server allows it via CORS headers. This lesson explains same-origin, preflight, and how to debug CORS errors.",
    [
      "Define same-origin vs cross-origin",
      "Explain Access-Control-Allow-Origin response header",
      "Recognize preflight OPTIONS for non-simple requests",
      "Distinguish CORS errors from server 404/500",
    ],
    {
      whatIs: `**Same origin** = same protocol + host + port.

\`https://app.com\` fetching \`https://api.app.com\` = **cross-origin**.

Browser allows the request but **blocks JS from reading the response** unless server sends:

\`\`\`
Access-Control-Allow-Origin: https://app.com
\`\`\`

(or \`*\` for public APIs — not with credentials)

\`\`\`javascript
// Simple GET to public API — often works
const res = await fetch('https://api.example.com/data');
const data = await res.json();

// With cookies — needs server CORS + credentials
await fetch('https://api.example.com/me', {
  credentials: 'include',
});
\`\`\`

### Preflight

Non-simple requests (custom headers, PUT, JSON Content-Type) trigger **OPTIONS** preflight first. Server must respond with Allow-Methods and Allow-Headers.

**CORS is browser security** — curl/Postman are not restricted. Fix on **server**, not by disabling browser security.`,
      whyUse: "Every SPA calling a separate API domain hits CORS. Misunderstanding it wastes hours blaming fetch.",
      whenToUse: "**Configure server CORS** for cross-origin APIs. **Same-origin proxy** in dev (Vite/Next rewrites). **Never** fix production CORS only in client.",
      steps: [
        { title: "Read error", body: "Console: 'blocked by CORS policy' — response may still exist but JS can't read it." },
        { title: "Check Network tab", body: "See OPTIONS preflight and response headers." },
        { title: "Allow-Origin", body: "Server must echo your origin or use *." },
        { title: "Credentials", body: "credentials: 'include' requires specific origin, not *." },
        { title: "Dev proxy", body: "Proxy /api → backend so browser sees same origin." },
      ],
      example: `\`\`\`javascript
// Express server side (you configure this, not fetch)
// res.setHeader('Access-Control-Allow-Origin', 'https://myapp.com');
// res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
\`\`\``,
      realWorld: "Stripe API from browser needs publishable key + CORS. Internal microservices behind API gateway. Supabase/Vercel handle CORS for you.",
      commonMistakes: `1. **Thinking fetch is broken** — server missing CORS headers
2. **Allow-Origin: * with credentials** — browser rejects
3. **Fixing only in frontend** — impossible for real CORS
4. **Ignoring preflight** — OPTIONS must succeed`,
      tryIt: `Fetch a public CORS-enabled API (jsonplaceholder). Then try a no-CORS URL and read the error message.`,
      quiz: quiz5([
        q("CORS is enforced by…", ["The browser", "JSON.parse", "CSS", "Git"], 0),
        q("Access-Control-Allow-Origin tells browser…", ["Which origins may read the response", "Which npm package to use", "DOM structure", "Cookie size"], 0),
        q("Preflight OPTIONS happens for…", ["Every GET", "Non-simple cross-origin requests", "localStorage only", "innerHTML"], 1),
      ]),
    }
  ),

  "url-objects": deep(
    30,
    "The URL API parses and builds URLs safely — no fragile string concatenation. searchParams makes query strings trivial to read and modify.",
    [
      "Parse URLs with new URL(href, base)",
      "Read hostname, pathname, hash, searchParams",
      "Add and delete query parameters with searchParams",
      "Build API URLs without manual ? and & errors",
    ],
    {
      whatIs: `\`\`\`javascript
const url = new URL('https://example.com/path?q=1&page=2#section');

console.log(url.hostname);   // example.com
console.log(url.pathname);   // /path
console.log(url.hash);       // #section
console.log(url.searchParams.get('q'));    // '1'
console.log(url.searchParams.get('page')); // '2'

// Modify query string
url.searchParams.set('page', '3');
url.searchParams.append('sort', 'name');
url.searchParams.delete('q');
console.log(url.href);
// https://example.com/path?page=3&sort=name#section
\`\`\`

### Relative URLs need a base

\`\`\`javascript
const rel = new URL('/api/users', 'https://api.example.com');
console.log(rel.href); // https://api.example.com/api/users
\`\`\`

| Property | Example |
|----------|---------|
| origin | https://example.com |
| searchParams | URLSearchParams API |
| toString() | Same as href |`,
      whyUse: "Pagination links, filter state in URL, OAuth redirect URLs. Safer than manual string splits.",
      whenToUse: "**URL** for parsing/building HTTP URLs. **URLSearchParams** alone if you only need ?key=value. **window.location** when reading current page URL.",
      steps: [
        { title: "Parse full URL", body: "new URL('https://...') — throws on invalid." },
        { title: "searchParams.get", body: "Returns string or null — not undefined." },
        { title: "set vs append", body: "set replaces key; append adds duplicate keys." },
        { title: "Relative + base", body: "new URL('/path', location.origin) in browser." },
        { title: "encodeURIComponent", body: "Still needed for individual param values with special chars." },
      ],
      example: `\`\`\`javascript
function buildApiUrl(path, params) {
  const url = new URL(path, 'https://api.example.com');
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }
  return url.href;
}

console.log(buildApiUrl('/search', { q: 'hello world', limit: 10 }));
\`\`\``,
      realWorld: "React Router reads location.search. Google Analytics UTM params. Share links with filter state.",
      commonMistakes: `1. **Manual ? concatenation** — & and encoding bugs
2. **Forgetting base for relative paths** — Invalid URL error
3. **searchParams.get returns null** — coalesce to default
4. **Double-encoding** — URL API encodes; don't encode entire href twice`,
      tryIt: `Parse current page URL (or a sample). Log hostname, get one param, set a new param, log href.`,
      quiz: quiz5([
        q("url.searchParams.get('x') returns null when…", ["Key missing", "Key is 0", "CSS loads", "fetch fails"], 0),
        q("new URL('/api', 'https://host.com') href is…", ["Invalid", "https://host.com/api", "/api only", "null"], 1),
        q("searchParams.set vs append…", ["Same", "set replaces, append can duplicate key", "append deletes", "set throws"], 1),
      ]),
    }
  ),

  "xmlhttprequest": deep(
    28,
    "XMLHttpRequest (XHR) is the legacy HTTP API before fetch. You still see it in old codebases and it alone supports upload progress. This lesson reads XHR so you are not lost in maintenance.",
    [
      "Recognize XMLHttpRequest constructor and open/send",
      "Handle onload, onerror, and readyState",
      "Compare XHR to modern fetch",
      "Know XHR upload progress events",
    ],
    {
      whatIs: `\`\`\`javascript
const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://api.example.com/data');
xhr.responseType = 'json';

xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    console.log(xhr.response);
  } else {
    console.error('HTTP', xhr.status);
  }
};

xhr.onerror = () => console.error('Network error');
xhr.send();
\`\`\`

| XHR | fetch |
|-----|-------|
| Event callbacks | Promise-based |
| Upload progress | No upload progress |
| Older IE support | Modern browsers |
| More verbose | Cleaner async/await |

\`\`\`javascript
xhr.upload.addEventListener('progress', (e) => {
  if (e.lengthComputable) {
    console.log((e.loaded / e.total) * 100 + '% uploaded');
  }
});
\`\`\``,
      whyUse: "Maintain legacy apps. Upload progress before newer APIs. Understand libraries built on XHR (old axios versions).",
      whenToUse: "**fetch** for new code. **XHR** when you need upload progress or must patch legacy. **axios** wraps XHR/fetch depending on environment.",
      steps: [
        { title: "open + send", body: "xhr.open(method, url); xhr.send(body|null)." },
        { title: "readyState 4", body: "DONE — response available." },
        { title: "status check", body: "200-299 success; XHR does not auto-reject on 404." },
        { title: "responseType", body: "'json' auto-parses JSON response." },
        { title: "Prefer fetch", body: "New features — default to fetch + AbortController." },
      ],
      example: `\`\`\`javascript
function xhrGet(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.responseType = 'json';
    xhr.onload = () => xhr.status < 300
      ? resolve(xhr.response)
      : reject(new Error('HTTP ' + xhr.status));
    xhr.onerror = () => reject(new Error('Network'));
    xhr.send();
  });
}
\`\`\``,
      realWorld: "jQuery.ajax internals. Old enterprise dashboards. File upload widgets with progress bars.",
      commonMistakes: `1. **Using XHR in new projects** — fetch is simpler
2. **No status check** — 500 treated as success
3. **Forgetting async** — onload fires later, not after send()
4. **CORS same rules** — XHR also blocked without CORS headers`,
      tryIt: `Wrap xhrGet in a Promise for a public JSON API. Log result. Compare syntax to fetch version.`,
      quiz: quiz5([
        q("XHR upload progress uses…", ["xhr.download only", "xhr.upload progress events", "localStorage", "CSS animations"], 1),
        q("Modern alternative to XHR is…", ["innerHTML", "fetch", "querySelector only", "RegExp"], 1),
        q("xhr.status 404 with onload means…", ["Network failed", "HTTP response received (error status)", "JSON invalid", "CORS fixed"], 1),
      ]),
    }
  ),

  "websocket": deep(
    34,
    "WebSocket opens a persistent two-way connection between browser and server — ideal for chat, live scores, and collaborative editing. This lesson covers connection lifecycle and message handling.",
    [
      "Open a WebSocket with new WebSocket(url)",
      "Listen for open, message, error, and close events",
      "Send and receive string or binary messages",
      "Compare WebSocket to polling and SSE",
    ],
    {
      whatIs: `**WebSocket** upgrades HTTP to a full-duplex TCP connection:

\`\`\`javascript
const ws = new WebSocket('wss://chat.example.com/socket');

ws.addEventListener('open', () => {
  console.log('Connected');
  ws.send(JSON.stringify({ type: 'join', room: 'general' }));
});

ws.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data);
});

ws.addEventListener('close', () => console.log('Disconnected'));
ws.addEventListener('error', (e) => console.error('WS error', e));

// Send later
ws.send('Hello');
ws.close();
\`\`\`

| Protocol | Direction | Use case |
|----------|-----------|----------|
| WebSocket | Both ways | Chat, games, collaboration |
| SSE | Server → client | Live feeds, notifications |
| fetch polling | Client pulls | Simple updates |

Use \`wss://\` (secure) in production, like HTTPS.`,
      whyUse: "Low latency bidirectional messaging. Server can push without client asking every second.",
      whenToUse: "**WebSocket** real-time two-way. **SSE** one-way server push. **fetch** request/response REST.",
      steps: [
        { title: "Connect", body: "new WebSocket(url) — async until open event." },
        { title: "JSON messages", body: "JSON.stringify on send, JSON.parse on message." },
        { title: "Reconnect logic", body: "On close, exponential backoff reconnect pattern." },
        { title: "Heartbeat", body: "Ping/pong to detect dead connections." },
        { title: "Close cleanly", body: "ws.close() on page unload." },
      ],
      example: `\`\`\`javascript
function connectChat(room) {
  const ws = new WebSocket('wss://chat.example.com');
  ws.onopen = () => ws.send(JSON.stringify({ join: room }));
  ws.onmessage = (e) => renderMessage(JSON.parse(e.data));
  return ws;
}
\`\`\``,
      realWorld: "Slack, Discord, Figma multiplayer cursors. Crypto price tickers. Online game state sync.",
      commonMistakes: `1. **Sending before open** — queue messages until open event
2. **No reconnect** — mobile networks drop connections
3. **ws:// on HTTPS page** — mixed content blocked
4. **Huge messages** — chunk or use binary for performance`,
      tryIt: `Connect to a public echo WebSocket (e.g. wss://echo.websocket.org). Send a string, log echoed reply.`,
      quiz: quiz5([
        q("WebSocket supports…", ["Server to client only", "Two-way communication", "CSS only", "File system"], 1),
        q("Secure WebSocket URL scheme is…", ["http://", "wss://", "ftp://", "file://"], 1),
        q("ws.send() before open event…", ["Always works", "May fail — wait for open", "Deletes DOM", "Runs CSS"], 1),
      ]),
    }
  ),

  "server-sent-events": deep(
    30,
    "Server-Sent Events (SSE) stream text events from server to browser over one long-lived HTTP connection. EventSource is simpler than WebSocket when you only need server push.",
    [
      "Connect with new EventSource(url)",
      "Handle message and custom event types",
      "Explain SSE vs WebSocket tradeoffs",
      "Implement automatic reconnection behavior",
    ],
    {
      whatIs: `**EventSource** listens for server-pushed events:

\`\`\`javascript
const source = new EventSource('/api/live-feed');

source.onmessage = (event) => {
  console.log('Default event:', event.data);
};

source.addEventListener('price-update', (event) => {
  const data = JSON.parse(event.data);
  console.log('Price:', data.price);
});

source.onerror = () => console.log('Connection error — browser retries');

// Close when done
source.close();
\`\`\`

Server sends text format:

\`\`\`
data: {"price": 42}

event: price-update
data: {"price": 43}

\`\`\`

| Feature | SSE | WebSocket |
|---------|-----|-----------|
| Direction | Server → client | Both ways |
| Protocol | HTTP | WS upgrade |
| Reconnect | Built-in | Manual |
| Binary | Text only | Yes |`,
      whyUse: "Live logs, stock tickers, AI streaming tokens, notification feeds — one-way push without WS complexity.",
      whenToUse: "**EventSource** server-to-client streams. **WebSocket** chat and games. **fetch** one-shot data.",
      steps: [
        { title: "EventSource url", body: "GET endpoint that keeps connection open." },
        { title: "onmessage", body: "Default unnamed events — event.data is string." },
        { title: "Custom events", body: "addEventListener('event-name', ...) matches server event: line." },
        { title: "JSON parse", body: "Server usually sends JSON in data: field." },
        { title: "close()", body: "Clean up on component unmount." },
      ],
      example: `\`\`\`javascript
const es = new EventSource('/api/notifications');
es.onmessage = (e) => {
  const note = JSON.parse(e.data);
  showToast(note.text);
};
\`\`\``,
      realWorld: "OpenAI streaming chat APIs often use SSE. CI build log streams. Sports live scoreboards.",
      commonMistakes: `1. **SSE for client-to-server** — use fetch or WebSocket for uploads
2. **POST with EventSource** — only GET; pass auth via query or cookies
3. **Forgetting close()** — leaks connections on SPA route change
4. **CORS** — EventSource needs CORS like fetch`,
      tryIt: `If you have an SSE endpoint, connect and log 3 events. Otherwise read EventSource docs and sketch server response format.`,
      quiz: quiz5([
        q("EventSource is…", ["Two-way binary socket", "Server-to-client HTTP stream", "CSS animation API", "IndexedDB"], 1),
        q("SSE event data is…", ["Always binary", "Text in event.data", "DOM node", "Promise"], 1),
        q("EventSource reconnect on error is…", ["Never", "Automatic by browser", "Manual only via WebSocket", "Disabled by CSS"], 1),
      ]),
    }
  ),

  "long-polling": deep(
    28,
    "Long polling simulates push by holding a request open until the server has data, then immediately opening a new one. This lesson explains the pattern used before WebSockets were ubiquitous.",
    [
      "Describe short vs long polling",
      "Implement a long-poll loop with async fetch",
      "Compare long polling to WebSocket and SSE",
      "Know when long polling is still used",
    ],
    {
      whatIs: `### Short polling

\`\`\`javascript
setInterval(async () => {
  const res = await fetch('/api/messages?since=' + lastId);
  const msgs = await res.json();
  msgs.forEach(render);
}, 3000); // hits server every 3s even if empty
\`\`\`

### Long polling

Server **holds** the request until a message arrives (or timeout), then client **immediately** reconnects:

\`\`\`javascript
let lastId = 0;

async function longPoll() {
  while (true) {
    try {
      const res = await fetch('/api/wait?since=' + lastId);
      const msgs = await res.json();
      for (const m of msgs) {
        render(m);
        lastId = m.id;
      }
    } catch (err) {
      console.error(err);
      await new Promise(r => setTimeout(r, 2000)); // backoff
    }
  }
}
longPoll();
\`\`\`

| Approach | Pros | Cons |
|----------|------|------|
| Long poll | Works everywhere HTTP works | Latency, many connections |
| WebSocket | Efficient, low latency | Infra complexity |
| SSE | Simple server push | One-way only |`,
      whyUse: "Understand legacy real-time systems. Fallback when WebSockets blocked by corporate proxies.",
      whenToUse: "**WebSocket/SSE** for new real-time features. **Long polling** legacy support or extreme compatibility needs.",
      steps: [
        { title: "Short poll problems", body: "Wasted requests, 3s delay max." },
        { title: "Hold request", body: "Server waits up to 30s for new data." },
        { title: "Immediate reconnect", body: "After response, client loops fetch again." },
        { title: "Backoff on error", body: "Don't tight-loop on server failure." },
        { title: "Upgrade path", body: "Detect WebSocket support and prefer it." },
      ],
      example: `\`\`\`javascript
async function pollLoop(signal) {
  let since = 0;
  while (!signal.aborted) {
    const res = await fetch('/api/events?since=' + since, { signal });
    const events = await res.json();
    events.forEach(e => { since = e.id; handle(e); });
  }
}
\`\`\``,
      realWorld: "Old Facebook chat. Environments blocking WebSocket. Some BOSH XMPP bridges.",
      commonMistakes: `1. **Tight infinite loop on error** — add delay
2. **No timeout on server** — connections pile up
3. **Using long poll for new apps** — prefer WS/SSE
4. **No AbortSignal** — can't cancel on navigation`,
      tryIt: `Write short-poll setInterval vs pseudo long-poll while loop in comments — list tradeoffs in 3 bullets.`,
      quiz: quiz5([
        q("Long polling means…", ["One request forever", "Hold request until data then reconnect", "No HTTP", "CSS keyframes"], 1),
        q("Short polling wastes…", ["Nothing ever", "Requests when no new data", "All memory", "DOM only"], 1),
        q("Modern replacement for long poll is often…", ["innerHTML", "WebSocket or SSE", "Cookies only", "RegExp"], 1),
      ]),
    }
  ),

  "cookies": deep(
    32,
    "Cookies are small strings the browser stores and sends with every matching request — sessions, auth, and preferences. document.cookie is awkward; this lesson teaches reading, writing, and security basics.",
    [
      "Read and write cookies via document.cookie",
      "Explain HttpOnly, Secure, SameSite attributes",
      "Contrast cookies with localStorage for auth",
      "Parse cookie strings into key-value pairs",
    ],
    {
      whatIs: `\`\`\`javascript
// Write — note: entire cookie string at once
document.cookie = 'theme=dark; path=/; max-age=604800';

// Read — returns ALL cookies as one semicolon-separated string
console.log(document.cookie); // "theme=dark; session=abc123"

// Parse one name
function getCookie(name) {
  const match = document.cookie.match(
    new RegExp('(?:^|; )' + name + '=([^;]*)')
  );
  return match ? decodeURIComponent(match[1]) : null;
}
\`\`\`

| Attribute | Purpose |
|-----------|---------|
| HttpOnly | JS cannot read — set by server only |
| Secure | HTTPS only |
| SameSite | CSRF protection (Strict/Lax) |
| max-age / expires | Lifetime |

**Auth tokens in document.cookie** are visible to any XSS script — production auth uses **HttpOnly** cookies set by server.`,
      whyUse: "Session IDs sent automatically on every request. Server-side auth. Remember-me login.",
      whenToUse: "**HttpOnly server cookies** for session auth. **document.cookie** for non-sensitive UI prefs only. **localStorage** not sent to server automatically.",
      steps: [
        { title: "Set cookie", body: "name=value; path=/; max-age=seconds." },
        { title: "Read all", body: "document.cookie — no getCookie API built in." },
        { title: "Delete", body: "Set max-age=0 or expires in past." },
        { title: "HttpOnly", body: "Cannot set from JS — server Set-Cookie header." },
        { title: "SameSite", body: "Lax default — cross-site POST won't send cookie." },
      ],
      example: `\`\`\`javascript
function setCookie(name, value, days) {
  const maxAge = days * 24 * 60 * 60;
  document.cookie = name + '=' + encodeURIComponent(value)
    + '; path=/; max-age=' + maxAge + '; SameSite=Lax';
}
\`\`\``,
      realWorld: "Login sessions. GDPR cookie banners. Analytics _ga cookie. JWT in HttpOnly cookie pattern.",
      commonMistakes: `1. **Storing JWT in localStorage** — XSS steals it; HttpOnly cookie safer
2. **Forgetting path=/** — cookie not visible site-wide
3. **Thinking JS can read HttpOnly** — it cannot by design
4. **Huge cookies** — 4KB limit per cookie`,
      tryIt: `setCookie('practice', 'hello', 1). Read with getCookie. Delete by max-age=0. Log document.cookie each step.`,
      quiz: quiz5([
        q("HttpOnly cookies…", ["Can be read by document.cookie", "Cannot be read by JavaScript", "Store images", "Replace fetch"], 1),
        q("Cookies are sent to server…", ["Never", "Automatically on matching requests", "Only via POST body", "Only in CSS"], 1),
        q("SameSite=Lax helps prevent…", ["Syntax errors", "Some CSRF cross-site cookie sends", "JSON parse", "DOM creation"], 1),
      ]),
    }
  ),

  "indexeddb": deep(
    36,
    "IndexedDB is the browser's structured database for large amounts of data — offline apps, caches, and drafts. This lesson covers opening a database, transactions, and the async IDB API.",
    [
      "Open a database with indexedDB.open",
      "Create object stores in onupgradeneeded",
      "Run read/write transactions",
      "Compare IndexedDB to localStorage limits",
    ],
    {
      whatIs: `**IndexedDB** stores structured records (objects, Blobs) keyed by index — not just strings.

\`\`\`javascript
const request = indexedDB.open('MyAppDB', 1);

request.onupgradeneeded = (event) => {
  const db = event.target.result;
  if (!db.objectStoreNames.contains('notes')) {
    db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
  }
};

request.onsuccess = (event) => {
  const db = event.target.result;
  const tx = db.transaction('notes', 'readwrite');
  const store = tx.objectStore('notes');

  store.add({ title: 'First note', body: 'Hello IndexedDB' });
  store.get(1).onsuccess = (e) => console.log(e.target.result);
};
\`\`\`

| | localStorage | IndexedDB |
|---|--------------|-----------|
| Data | Strings | Objects, Blobs |
| Size | ~5MB | Much larger |
| Queries | Key only | Indexes, cursors |
| API | Sync | Async events |

Modern wrappers: **idb**, **Dexie.js** simplify the verbose API.`,
      whyUse: "Offline-first PWAs. Cache thousands of records. Store images and PDFs client-side.",
      whenToUse: "**IndexedDB** large structured offline data. **localStorage** small prefs. **Server DB** source of truth for shared data.",
      steps: [
        { title: "open + version", body: "Version bump triggers onupgradeneeded for schema changes." },
        { title: "object store", body: "Like a table — create in upgrade only." },
        { title: "transaction", body: "All reads/writes inside db.transaction(store, mode)." },
        { title: "add/put/get", body: "add fails on duplicate key; put upserts." },
        { title: "Use a library", body: "Dexie wraps IDB in Promises — production standard." },
      ],
      example: `\`\`\`javascript
// Conceptual — real apps use Dexie or idb
function saveNote(db, note) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction('notes', 'readwrite');
    const req = tx.objectStore('notes').put(note);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
\`\`\``,
      realWorld: "Google Docs offline mode. Figma local cache. PWAs syncing when back online.",
      commonMistakes: `1. **Creating stores outside upgrade** — throws error
2. **Closing db mid-transaction** — data corruption risk
3. **Assuming sync API** — everything is async callbacks
4. **No version migration plan** — schema changes need upgrade handler`,
      tryIt: `Sketch on paper: one object store 'todos' with keyPath id. List three methods you'd call (add, getAll, delete).`,
      quiz: quiz5([
        q("IndexedDB stores…", ["Only CSS strings", "Structured data including objects", "Git repos", "HTTP headers only"], 1),
        q("objectStore is created in…", ["Any click handler", "onupgradeneeded", "CSS file", "fetch catch"], 1),
        q("IndexedDB API is…", ["Synchronous like localStorage", "Asynchronous", "SQL only", "Deprecated"], 1),
      ]),
    }
  ),

  "bezier-curve": deep(
    30,
    "Bézier curves define smooth motion paths — CSS easing functions and canvas drawing both use them. This lesson builds intuition for control points and cubic curves behind ease-in-out.",
    [
      "Explain quadratic vs cubic Bézier curves",
      "Relate CSS cubic-bezier() to control points",
      "Understand P0, P1, P2, P3 anchor and control points",
      "Connect curves to smooth animation feel",
    ],
    {
      whatIs: `A **Bézier curve** is a smooth path interpolated between points using control points that pull the curve.

### CSS easing

\`\`\`css
transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
/*                      P1x  P1y  P2x  P2y — control points */
\`\`\`

\`cubic-bezier(0, 0, 1, 1)\` = linear
\`cubic-bezier(0.42, 0, 0.58, 1)\` ≈ ease-in-out

### Canvas cubic curve

\`\`\`javascript
const ctx = canvas.getContext('2d');
ctx.beginPath();
ctx.moveTo(50, 200);    // P0 start
ctx.bezierCurveTo(100, 50, 200, 350, 250, 200); // P1, P2 controls, P3 end
ctx.stroke();
\`\`\`

The curve does not pass through P1/P2 — they **magnetically pull** the path.`,
      whyUse: "Natural motion — robots feel mechanical with linear easing. Design tools (Figma) export Bézier handles.",
      whenToUse: "**cubic-bezier** custom easing. **Canvas/SVG** paths. **Linear** only for progress bars.",
      steps: [
        { title: "DevTools easing", body: "Chrome Animation inspector — drag Bézier handles." },
        { title: "ease presets", body: "ease, ease-in, ease-out map to specific curves." },
        { title: "Control points", body: "Y > 1 or < 0 — overshoot bounce effects." },
        { title: "quadratic", body: "One control point — simpler arcs." },
        { title: "Match feel", body: "UI exit fast start slow end — ease-in." },
      ],
      example: `\`\`\`javascript
// Compare linear vs custom easing on same element
box.style.transition = 'transform 1s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
box.style.transform = 'translateX(200px)'; // slight overshoot bounce
\`\`\``,
      realWorld: "Material Design motion spec. Apple spring animations. Game character path smoothing.",
      commonMistakes: `1. **linear for everything** — feels robotic
2. **Extreme control points** — animation overshoots unexpectedly
3. **Confusing canvas vs CSS** — same math, different APIs
4. **Ignoring prefers-reduced-motion** — respect accessibility`,
      tryIt: `Animate a box with transition and two different cubic-bezier values. Compare feel side by side.`,
      quiz: quiz5([
        q("cubic-bezier in CSS controls…", ["Font size", "Animation easing over time", "fetch timeout", "Cookie expiry"], 1),
        q("Bézier control points…", ["Are always on the curve", "Pull the curve shape", "Are DOM nodes", "Are RegExp flags"], 1),
        q("ctx.bezierCurveTo draws…", ["A straight line only", "A cubic Bézier path", "A fetch request", "A cookie"], 1),
      ]),
    }
  ),

  "css-animations-js": deep(
    30,
    "CSS handles the frames; JavaScript triggers and controls them. This lesson wires class toggles, animation events, and Web Animations API for declarative motion you control from code.",
    [
      "Trigger CSS animations by adding/removing classes",
      "Listen for animationend and transitionend events",
      "Use element.animate() from Web Animations API",
      "Pause, reverse, and cancel animations from JS",
    ],
    {
      whatIs: `### Class-triggered CSS

\`\`\`css
.panel { transform: translateX(0); transition: transform 0.3s ease; }
.panel.open { transform: translateX(100%); }
\`\`\`

\`\`\`javascript
panel.classList.add('open');

panel.addEventListener('transitionend', (e) => {
  if (e.propertyName === 'transform') console.log('Slide done');
});
\`\`\`

### Web Animations API

\`\`\`javascript
const anim = box.animate(
  [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }],
  { duration: 300, easing: 'ease-out', fill: 'forwards' }
);

anim.pause();
anim.play();
anim.reverse();
anim.cancel();

anim.finished.then(() => console.log('Complete'));
\`\`\`

**Prefer CSS for styling** — JS decides when, CSS defines how.`,
      whyUse: "GPU-accelerated transforms and opacity. Cleaner than manual rAF for simple effects.",
      whenToUse: "**CSS + classList** menus and modals. **element.animate()** programmatic sequences. **rAF** physics and game loops.",
      steps: [
        { title: "Toggle class", body: "JS adds .visible — CSS @keyframes runs." },
        { title: "animationend", body: "Remove class or chain next animation." },
        { title: "element.animate", body: "Returns Animation object — control playback." },
        { title: "fill forwards", body: "Keep end state after animation finishes." },
        { title: "will-change", body: "Hint browser for transform-heavy animations." },
      ],
      example: `\`\`\`javascript
async function flashError(input) {
  const anim = input.animate(
    [{ borderColor: 'red' }, { borderColor: 'transparent' }],
    { duration: 600, iterations: 2 }
  );
  await anim.finished;
}
\`\`\``,
      realWorld: "Toast slide-in. Modal fade. Skeleton loading shimmer. Framer Motion uses similar primitives under the hood.",
      commonMistakes: `1. **Animating width/height** — janky; use transform
2. **No transitionend cleanup** — orphaned classes
3. **Mixing inline style + class** — specificity fights
4. **Ignoring reduced motion** — check matchMedia preference`,
      tryIt: `Button toggles .open on a div with CSS transition. Log transitionend. Try element.animate for a pulse effect.`,
      quiz: quiz5([
        q("element.animate() returns…", ["Cookie", "Animation object", "Promise only", "RegExp"], 1),
        q("Best performance animates…", ["width and top", "transform and opacity", "every property always", "innerHTML"], 1),
        q("transitionend fires when…", ["fetch completes", "CSS transition finishes", "WebSocket opens", "Cookie expires"], 1),
      ]),
    }
  ),

  "javascript-animations": deep(
    34,
    "requestAnimationFrame syncs your draw loop to the display refresh (~60fps). This lesson builds manual animations — position over time, easing functions, and when to pick rAF over CSS.",
    [
      "Use requestAnimationFrame for animation loops",
      "Update properties based on elapsed time",
      "Apply easing functions to progress 0→1",
      "Cancel animations with cancelAnimationFrame",
    ],
    {
      whatIs: `**requestAnimationFrame** calls your function before the next repaint:

\`\`\`javascript
let start = null;

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function step(timestamp) {
  if (!start) start = timestamp;
  const elapsed = timestamp - start;
  const duration = 1000; // ms
  const raw = Math.min(elapsed / duration, 1);
  const t = easeOutQuad(raw);

  box.style.transform = 'translateX(' + (t * 300) + 'px)';

  if (raw < 1) {
    requestAnimationFrame(step);
  }
}

const id = requestAnimationFrame(step);
// cancelAnimationFrame(id) to stop
\`\`\`

| Approach | Best for |
|----------|----------|
| CSS transitions | Simple state changes |
| element.animate() | Declarative keyframes |
| rAF loop | Physics, drag, canvas games |

**Time-based** animation (elapsed/duration) keeps speed consistent across frame rates.`,
      whyUse: "Canvas games, custom charts, scroll-linked effects, drag-and-drop with momentum.",
      whenToUse: "**rAF** per-frame logic and canvas. **CSS** simple UI transitions. **Never setInterval** for visual animation — rAF pauses in background tabs.",
      steps: [
        { title: "rAF loop", body: "Function calls itself via requestAnimationFrame until done." },
        { title: "Timestamp arg", body: "Use performance time, not Date.now() gaps." },
        { title: "Normalize t 0-1", body: "elapsed / duration, clamp with Math.min." },
        { title: "Apply easing", body: "Map t through ease function before applying." },
        { title: "cancel", body: "Store id — cancel on unmount or user stop." },
      ],
      example: `\`\`\`javascript
function animateValue(from, to, duration, onFrame) {
  const t0 = performance.now();
  function frame(now) {
    const p = Math.min((now - t0) / duration, 1);
    onFrame(from + (to - from) * p);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

animateValue(0, 100, 800, (v) => { counter.textContent = Math.round(v); });
\`\`\``,
      realWorld: "Canvas particle systems. Apple.com scroll animations. Custom chart transitions. Three.js render loop.",
      commonMistakes: `1. **setInterval(fn, 16)** — not synced to display, wastes battery
2. **Frame-based not time-based** — speed varies on 120Hz screens
3. **Animating layout properties** — use transform
4. **No cancel on unmount** — memory and jank leaks`,
      tryIt: `rAF loop moves a div 300px over 1s with easeOutQuad. Log when animation completes.`,
      quiz: quiz5([
        q("requestAnimationFrame syncs to…", ["Git commits", "Display refresh rate", "Cookie expiry", "SQL queries"], 1),
        q("Time-based animation uses…", ["Frame count only", "elapsed / duration", "random Math", "innerHTML length"], 1),
        q("cancelAnimationFrame stops…", ["CSS file load", "A scheduled rAF callback", "All JavaScript", "IndexedDB"], 1),
      ]),
    }
  ),

  "web-components-intro": deep(
    32,
    "Web Components are native browser building blocks — Custom Elements, Shadow DOM, and HTML templates — for reusable widgets without a framework. This lesson maps the three specs and when they fit.",
    [
      "Name the three Web Components standards",
      "Explain encapsulation benefit of Shadow DOM",
      "Compare Web Components to React components",
      "Know framework interop patterns",
    ],
    {
      whatIs: `### Three pillars

| Spec | What it does |
|------|--------------|
| **Custom Elements** | Define new HTML tags (\`<my-button>\`) |
| **Shadow DOM** | Encapsulated DOM + styles inside component |
| **<template>** | Inert HTML cloned into components |

\`\`\`javascript
// Minimal custom element (no shadow yet)
class HelloBox extends HTMLElement {
  connectedCallback() {
    this.textContent = 'Hello from ' + this.tagName;
  }
}
customElements.define('hello-box', HelloBox);
\`\`\`

\`\`\`html
<hello-box></hello-box>
\`\`\`

**Shadow DOM** prevents outer CSS from breaking inner layout and inner styles from leaking out.

React, Vue, and Angular can **consume** custom elements and gradually adopt them — they do not replace frameworks for app architecture.`,
      whyUse: "Design system widgets shared across React and vanilla pages. Embed components in CMS without build step.",
      whenToUse: "**Web Components** shared library widgets, embeddable widgets. **React** full app UI with rich ecosystem.",
      steps: [
        { title: "Custom element class", body: "extends HTMLElement, define with customElements.define." },
        { title: "Lifecycle", body: "connectedCallback when added to DOM." },
        { title: "Shadow root", body: "attachShadow({ mode: 'open' }) — next lessons." },
        { title: "Template clone", body: "<template> + cloneNode for markup reuse." },
        { title: "Framework use", body: "Import '@company/button' in React like any element." },
      ],
      example: `\`\`\`html
<script>
  class AppFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML = '<footer>© 2026 DevLearn</footer>';
    }
  }
  customElements.define('app-footer', AppFooter);
</script>
<app-footer></app-footer>
\`\`\``,
      realWorld: "GitHub include-fragment-element. Salesforce Lightning. Adobe Spectrum Web Components. YouTube player embeds.",
      commonMistakes: `1. **Replacing entire React app** — Web Components are widgets, not routers
2. **Skipping Shadow DOM** — styles leak both ways
3. **Wrong naming** — must contain hyphen: my-widget not mywidget
4. **SSR without plan** — custom elements need client registration`,
      tryIt: `Define a custom element with a hyphenated name. Use it in HTML. Log when connectedCallback runs.`,
      quiz: quiz5([
        q("Custom element names must…", ["Be one word", "Contain a hyphen", "Start with number", "Match CSS class"], 1),
        q("Shadow DOM provides…", ["Git versioning", "Style and DOM encapsulation", "fetch caching", "SQL storage"], 1),
        q("Web Components work with React…", ["Never", "As custom HTML tags", "Only as replacements", "Only in Node"], 1),
      ]),
    }
  ),

  "custom-elements": deep(
    34,
    "Custom Elements let you define new HTML tags with JavaScript classes. This lesson covers lifecycle callbacks, attributes, and building a reusable button component.",
    [
      "Extend HTMLElement and register with customElements.define",
      "Implement connectedCallback and disconnectedCallback",
      "React to attribute changes with observedAttributes",
      "Use custom events to communicate outward",
    ],
    {
      whatIs: `\`\`\`javascript
class MyButton extends HTMLElement {
  static get observedAttributes() {
    return ['label', 'disabled'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = \`
      <style>
        button { padding: 0.5rem 1rem; cursor: pointer; }
        button:disabled { opacity: 0.5; }
      </style>
      <button><slot></slot></button>
    \`;
    this._btn = this.shadowRoot.querySelector('button');
  }

  connectedCallback() {
    this._btn.addEventListener('click', () => {
      if (!this.hasAttribute('disabled')) {
        this.dispatchEvent(new CustomEvent('my-click', { bubbles: true }));
      }
    });
  }

  attributeChangedCallback(name, _old, value) {
    if (name === 'disabled') {
      this._btn.disabled = value !== null;
    }
  }
}

customElements.define('my-button', MyButton);
\`\`\`

\`\`\`html
<my-button label="Save">Save</my-button>
\`\`\`

Lifecycle: **constructor** → **connectedCallback** → **attributeChangedCallback** → **disconnectedCallback**.`,
      whyUse: "Truly reusable tags that work in any HTML page. Framework-agnostic design systems.",
      whenToUse: "**Custom elements** encapsulate UI widgets. **Attributes** for config. **Custom events** for parent communication.",
      steps: [
        { title: "define tag", body: "customElements.define('my-btn', Class) — hyphen required." },
        { title: "constructor setup", body: "attachShadow, template, query refs — no DOM access before connected." },
        { title: "observedAttributes", body: "Static getter lists watched attribute names." },
        { title: "attributeChangedCallback", body: "Sync attribute → internal state." },
        { title: "CustomEvent", body: "dispatchEvent with bubbles: true for delegation." },
      ],
      example: `\`\`\`javascript
document.querySelector('my-button').addEventListener('my-click', () => {
  console.log('Button clicked — handle in parent');
});
\`\`\``,
      realWorld: "Shoelace, Lit, Ionic components. Micro-frontends sharing UI primitives.",
      commonMistakes: `1. **DOM work in constructor before connected** — limited in some browsers
2. **No observedAttributes** — attributeChangedCallback never fires
3. **Forgetting super()** in constructor
4. **InnerHTML without shadow** — global CSS breaks component`,
      tryIt: `Build my-badge that shows a count attribute. Update badge text when attribute changes from JS.`,
      quiz: quiz5([
        q("connectedCallback runs when…", ["Class defined", "Element added to DOM", "CSS loads", "fetch resolves"], 1),
        q("observedAttributes enables…", ["Cookie storage", "attributeChangedCallback", "WebSocket", "IndexedDB"], 1),
        q("CustomEvent with bubbles:true…", ["Stops propagation", "Travels up DOM like normal events", "Deletes shadow root", "Parses JSON"], 1),
      ]),
    }
  ),
};
