import { q } from "../helper.mjs";
import { deep, quiz5 } from "./build-lesson.mjs";

export const PART8_EVENTS_BROWSER = {
  "window-size-scrolling": deep(
    32,
    "The window object exposes viewport dimensions and scroll position — essential for responsive layouts, sticky headers, and scroll-to-top buttons.",
    [
      "Read viewport size with innerWidth and innerHeight",
      "Get scroll position with scrollY and scrollX",
      "Scroll programmatically with scrollTo and scrollBy",
      "Distinguish window scroll from element scroll",
    ],
    {
      whatIs: `### Window dimensions

| Property | Meaning |
|----------|---------|
| window.innerWidth / innerHeight | Viewport size (visible area, includes scrollbar) |
| window.outerWidth / outerHeight | Whole browser window including toolbars |
| document.documentElement.clientWidth | Viewport without scrollbar (sometimes) |

\`\`\`javascript
console.log(window.innerWidth, window.innerHeight);
console.log('Scrolled:', window.scrollY); // pixels from top (alias: pageYOffset)
\`\`\`

### Scrolling the page

\`\`\`javascript
window.scrollTo(0, 0);           // jump to top
window.scrollBy(0, 200);         // scroll down 200px
window.scrollTo({
  top: 500,
  behavior: 'smooth'            // animated scroll
});
\`\`\`

**window** scrolls the document. **element.scrollTop** scrolls inside a div (see element-size-scrolling lesson).`,
      whyUse: "Responsive breakpoints in JS, infinite scroll triggers, parallax, scroll-spy nav, back-to-top buttons.",
      whenToUse: "**innerWidth** for layout decisions. **scrollY** for scroll progress. **scrollTo** for anchor navigation and UX polish.",
      steps: [
        { title: "Log viewport", body: "Resize browser — watch innerWidth change in console." },
        { title: "Log scrollY", body: "Scroll page, log window.scrollY after each scroll." },
        { title: "scrollTo top", body: "Button calls window.scrollTo(0, 0)." },
        { title: "Smooth scroll", body: "scrollTo({ top: 1000, behavior: 'smooth' })." },
        { title: "Resize listener", body: "window.addEventListener('resize', ...) — debounce in production." },
      ],
      example: `\`\`\`javascript
const btn = document.querySelector('#top');
btn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  btn.hidden = window.scrollY < 300;
});
\`\`\``,
      realWorld: "Sticky headers that shrink on scroll. Analytics scroll depth. Mobile 100vh fixes using innerHeight.",
      commonMistakes: `1. **Using outerWidth for layout** — toolbars skew it; use innerWidth
2. **Forgetting scroll is async with smooth** — can't read final position immediately
3. **Mixing window scroll with element scroll** — overflow:auto div has its own scrollTop
4. **No resize debounce** — layout thrashing on every pixel`,
      tryIt: `Log innerWidth and scrollY on scroll. Add button that smooth-scrolls to top when scrollY > 400.`,
      quiz: quiz5([
        q("window.innerWidth measures…", ["Whole monitor", "Visible viewport width", "Document total width always", "CSS file size"], 1),
        q("window.scrollY is…", ["CSS color", "Pixels scrolled from top", "Number of scripts", "Tab count"], 1),
        q("scrollTo({ behavior: 'smooth' })…", ["Deletes DOM", "Animates scroll", "Loads new page", "Stops events"], 1),
      ]),
    }
  ),

  "coordinates": deep(
    34,
    "Mouse events and element positioning use multiple coordinate systems — client, page, and screen. getBoundingClientRect() is how you measure elements on screen.",
    [
      "Read clientX/clientY relative to viewport",
      "Convert to document coordinates with scroll offset",
      "Use getBoundingClientRect() for element position and size",
      "Place tooltips and popovers using rect values",
    ],
    {
      whatIs: `### Mouse event coordinates

| Property | Relative to |
|----------|-------------|
| event.clientX, clientY | Viewport (window) top-left |
| event.pageX, pageY | Whole document (includes scroll) |
| event.screenX, screenY | User's physical screen |

\`\`\`javascript
document.addEventListener('click', (e) => {
  console.log('Viewport:', e.clientX, e.clientY);
  console.log('Document:', e.pageX, e.pageY);
  // pageY ≈ clientY + window.scrollY
});
\`\`\`

### Element position

\`\`\`javascript
const rect = element.getBoundingClientRect();
// rect.left, rect.top — viewport coords of top-left corner
// rect.width, rect.height — size including padding + border
// rect.right, rect.bottom — computed edges

const docTop = rect.top + window.scrollY;
const docLeft = rect.left + window.scrollX;
\`\`\`

**getBoundingClientRect()** updates when you scroll — always fresh per call.`,
      whyUse: "Drag-and-drop positioning, tooltips near cursor, drawing on canvas, collision detection in games.",
      whenToUse: "**clientX/Y** for UI fixed to viewport. **getBoundingClientRect** for aligning overlays to elements. **pageX/Y** when layout depends on document scroll.",
      steps: [
        { title: "Click log coords", body: "Log clientX/Y and pageX/Y — scroll and compare." },
        { title: "getBoundingClientRect", body: "Log rect of a box — resize window, call again." },
        { title: "Tooltip position", body: "Place div at clientX + 10, clientY + 10 on mousemove." },
        { title: "Document coords", body: "rect.top + scrollY for absolute page position." },
        { title: "elementFromPoint", body: "document.elementFromPoint(clientX, clientY) — hit testing." },
      ],
      example: `\`\`\`javascript
const box = document.querySelector('#box');
const tip = document.querySelector('#tooltip');

box.addEventListener('mousemove', (e) => {
  const rect = box.getBoundingClientRect();
  const inside = e.clientX >= rect.left && e.clientX <= rect.right
    && e.clientY >= rect.top && e.clientY <= rect.bottom;
  tip.hidden = !inside;
  tip.style.left = e.clientX + 12 + 'px';
  tip.style.top = e.clientY + 12 + 'px';
});
\`\`\``,
      realWorld: "Figma-style selection boxes. Google Maps drag. Chart.js hover tooltips. Context menu placement.",
      commonMistakes: `1. **Using offsetLeft for viewport position** — ignores scroll and offset parents
2. **Caching rect too long** — stale after scroll/resize
3. **Confusing client vs page** — tooltip jumps when scrolled
4. **Ignoring CSS transforms** — getBoundingClientRect includes transforms (usually what you want)`,
      tryIt: `Hover a div — show tooltip at cursor using clientX/Y. Log getBoundingClientRect before and after scrolling.`,
      quiz: quiz5([
        q("clientX is relative to…", ["Document origin", "Viewport", "Parent element only", "Screen corner always"], 1),
        q("getBoundingClientRect().top is…", ["Distance from viewport top", "CSS class name", "Scroll speed", "Font size"], 0),
        q("pageY equals roughly…", ["clientY + scrollY", "clientY - scrollY", "screenY only", "innerWidth"], 0),
      ]),
    }
  ),

  "custom-events": deep(
    30,
    "CustomEvent lets components communicate through the DOM event system — dispatch named events with a detail payload, same bubbling and capture rules as clicks.",
    [
      "Create events with new CustomEvent(name, options)",
      "Pass data via the detail property",
      "Listen with addEventListener on any target",
      "Dispatch with element.dispatchEvent(event)",
    ],
    {
      whatIs: `Native events: \`click\`, \`submit\`. **Custom events** are names you define:

\`\`\`javascript
// Component A — dispatches
const event = new CustomEvent('cart-updated', {
  bubbles: true,       // travels up DOM (default false for CustomEvent!)
  detail: { count: 3, total: 29.99 }
});
document.dispatchEvent(event);

// Component B — listens
document.addEventListener('cart-updated', (e) => {
  console.log('Cart:', e.detail.count, e.detail.total);
});
\`\`\`

**Event** is the base class. **CustomEvent** adds \`detail\`. Names are case-sensitive strings — convention: \`kebab-case\`.

\`\`\`javascript
// On a specific element
const widget = document.querySelector('#widget');
widget.addEventListener('slide-change', (e) => {
  updateDots(e.detail.index);
});
widget.dispatchEvent(new CustomEvent('slide-change', { detail: { index: 2 } }));
\`\`\``,
      whyUse: "Decouple widgets without global state. Web Components use custom events as public API. Legacy jQuery .trigger() pattern modernized.",
      whenToUse: "**Cross-component** signals (cart updated, theme changed). **Web Components** notifying parent. **Not** for every internal function call — don't overuse.",
      steps: [
        { title: "Basic dispatch", body: "CustomEvent on document, log detail in listener." },
        { title: "bubbles: true", body: "Dispatch on child — parent hears it when bubbling enabled." },
        { title: "cancelable", body: "e.preventDefault() if cancelable: true — rare for custom." },
        { title: "Element target", body: "Listen on specific widget, not always document." },
        { title: "TypeScript", body: "Extend Event interface for detail typing in TS projects." },
      ],
      example: `\`\`\`javascript
class CartBadge extends HTMLElement {
  connectedCallback() {
    document.addEventListener('cart-updated', (e) => {
      this.textContent = String(e.detail.count);
    });
  }
}
customElements.define('cart-badge', CartBadge);

function addToCart(item) {
  // ... update cart state
  document.dispatchEvent(new CustomEvent('cart-updated', {
    bubbles: true,
    detail: { count: cart.length }
  }));
}
\`\`\``,
      realWorld: "Web Components (Lit, Shoelace). Micro-frontends signaling shell app. Native dialog events pattern.",
      commonMistakes: `1. **Forgetting bubbles: true** — parent never hears event
2. **Putting data on event itself** — use detail, not e.foo = bar
3. **Typos in event name** — silent failure, no listener fires
4. **Replacing all function calls** — over-engineering internal modules`,
      tryIt: `Button dispatches 'score-changed' with detail { score: 10 }. Span listener updates display.`,
      quiz: quiz5([
        q("Custom event payload goes in…", ["detail", "target", "bubbles only", "CSS"], 0),
        q("dispatchEvent is called on…", ["Event object", "Event target element/document", "CSS file", "fetch Response"], 1),
        q("CustomEvent bubbles by default…", ["true always", "false — set bubbles: true", "only on window", "never configurable"], 1),
      ]),
    }
  ),

  "mouse-events": deep(
    32,
    "Mouse events cover clicks, movement, and buttons — mousedown/mouseup/click, modifiers, and which button was pressed.",
    [
      "Handle click, dblclick, and contextmenu",
      "Use mousedown and mouseup for drag starts",
      "Read event.button and modifier keys (shiftKey, ctrlKey)",
      "Understand click = mousedown + mouseup on same element",
    ],
    {
      whatIs: `### Common mouse events

| Event | When |
|-------|------|
| mousedown | Button pressed |
| mouseup | Button released |
| click | mousedown + mouseup on same element (left button) |
| dblclick | Two quick clicks |
| contextmenu | Right-click (or long-press) |
| mousemove | Cursor moves (fires often — throttle in production) |

\`\`\`javascript
const box = document.querySelector('#box');

box.addEventListener('click', (e) => {
  console.log('Click at', e.clientX, e.clientY);
  console.log('Shift held?', e.shiftKey);
});

box.addEventListener('mousedown', (e) => {
  console.log('Button:', e.button); // 0=left, 1=middle, 2=right
});

box.addEventListener('contextmenu', (e) => {
  e.preventDefault(); // block default browser menu
  showCustomMenu(e.clientX, e.clientY);
});
\`\`\`

**buttons** (plural) — bitmask of which buttons are down during mousemove.`,
      whyUse: "Every interactive UI — buttons, drawing apps, custom context menus, resize handles.",
      whenToUse: "**click** for actions. **mousedown/mouseup** for drag. **contextmenu** for right-click menus. **mousemove** for hover tracking (careful: performance).",
      steps: [
        { title: "click coords", body: "Log clientX/Y on box click." },
        { title: "Modifiers", body: "Shift+click vs normal click — check shiftKey." },
        { title: "contextmenu", body: "preventDefault, show custom menu div." },
        { title: "mousedown vs click", body: "mousedown fires before click — order matters for drag." },
        { title: "dblclick", body: "Edit-in-place on double-click text." },
      ],
      example: `\`\`\`javascript
let isDrawing = false;

canvas.addEventListener('mousedown', () => { isDrawing = true; });
canvas.addEventListener('mouseup', () => { isDrawing = false; });
canvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;
  drawDot(e.offsetX, e.offsetY);
});
\`\`\``,
      realWorld: "Figma canvas. Google Docs text selection. Image crop handles. Game click-to-move.",
      commonMistakes: `1. **mousemove without throttle** — freezes page
2. **Only listening click for drag** — need mousedown/mouseup on document for drag outside element
3. **Ignoring touch** — use Pointer Events for unified input
4. **contextmenu without preventDefault** — browser menu still shows`,
      tryIt: `Div logs click position. Right-click shows custom menu at cursor. Shift+click logs 'extended'.`,
      quiz: quiz5([
        q("event.button === 0 is…", ["Right click", "Left click", "Middle only", "No button"], 1),
        q("click fires when…", ["Mouse enters element", "mousedown then mouseup on same element", "Page loads", "Key pressed"], 1),
        q("contextmenu default shows…", ["Alert box", "Browser right-click menu", "New tab", "Form submit"], 1),
      ]),
    }
  ),

  "mouseover-mouseout": deep(
    28,
    "mouseover and mouseout bubble — they fire when entering children too. mouseenter and mouseleave do not bubble, making them better for pure hover effects.",
    [
      "Explain bubbling difference: over/out vs enter/leave",
      "Use mouseenter for hover without child flicker",
      "Build dropdown menus with mouseover delegation",
      "Avoid hover gaps between parent and child",
    ],
    {
      whatIs: `### The bubbling trap

\`\`\`html
<div id="parent">Parent <span>Child</span></div>
\`\`\`

\`\`\`javascript
parent.addEventListener('mouseover', () => console.log('mouseover'));
parent.addEventListener('mouseenter', () => console.log('mouseenter'));
// Move from parent text into span:
// mouseover fires again (entered child)!
// mouseenter does NOT (still inside parent)
\`\`\`

| Event | Bubbles | Fires on child entry |
|-------|---------|----------------------|
| mouseover | Yes | Yes — flicker on nested elements |
| mouseout | Yes | Yes |
| mouseenter | No | No — stable hover on container |
| mouseleave | No | No |

\`\`\`javascript
btn.addEventListener('mouseenter', () => {
  btn.classList.add('hover');
});
btn.addEventListener('mouseleave', () => {
  btn.classList.remove('hover');
});
\`\`\``,
      whyUse: "Tooltips, button highlights, mega-menus. Wrong event choice causes hover menus that flicker closed.",
      whenToUse: "**mouseenter/leave** for simple hover on one element. **mouseover/out** when you need delegation (rare) or legacy code.",
      steps: [
        { title: "Nested demo", body: "Log mouseover vs mouseenter moving into child span." },
        { title: "Hover class", body: "mouseenter/leave toggles highlight — no flicker." },
        { title: "Menu gap", body: "Small delay before close — relatedTarget check." },
        { title: "CSS :hover", body: "Pure CSS hover often enough — JS when complex." },
        { title: "Touch devices", body: "No hover on mobile — don't rely on hover-only UX." },
      ],
      example: `\`\`\`javascript
const menu = document.querySelector('#dropdown');

menu.addEventListener('mouseenter', () => {
  menu.querySelector('.panel').hidden = false;
});
menu.addEventListener('mouseleave', () => {
  menu.querySelector('.panel').hidden = true;
});
\`\`\``,
      realWorld: "Nav dropdowns. Amazon category menus. Tooltip show/hide. Card lift on hover.",
      commonMistakes: `1. **mouseover for simple hover** — flickers on nested tags
2. **Hover-only critical UI** — inaccessible on touch
3. **No delay on menu close** — user can't move to submenu
4. **Confusing with pointerenter** — Pointer Events have same enter/leave pattern`,
      tryIt: `Parent with nested span — compare mouseover count vs mouseenter count moving across. Use enter/leave for stable hover.`,
      quiz: quiz5([
        q("mouseenter bubbles…", ["Yes", "No", "Only to document", "Only on buttons"], 1),
        q("mouseover fires again when…", ["Page scrolls", "Moving into child element", "Key pressed", "CSS loads"], 1),
        q("Best for stable button hover…", ["mouseout", "mouseenter/leave", "scroll", "submit"], 1),
      ]),
    }
  ),

  "drag-and-drop": deep(
    36,
    "HTML5 Drag and Drop uses draggable elements and drag/drop events with dataTransfer — built for moving items between zones, not always the best choice for custom UIs.",
    [
      "Set draggable=true on source elements",
      "Handle dragstart to set dataTransfer data",
      "Use dragover with preventDefault to allow drop",
      "Handle drop to read data and update UI",
    ],
    {
      whatIs: `### Minimal drag-and-drop

HTML:
\`\`\`html
<div id="item" draggable="true">Drag me</div>
<div id="zone">Drop zone</div>
\`\`\`

\`\`\`javascript
const item = document.querySelector('#item');
const zone = document.querySelector('#zone');

item.addEventListener('dragstart', (e) => {
  e.dataTransfer.setData('text/plain', item.id);
  e.dataTransfer.effectAllowed = 'move';
});

zone.addEventListener('dragover', (e) => {
  e.preventDefault(); // REQUIRED — else drop won't fire
  e.dataTransfer.dropEffect = 'move';
});

zone.addEventListener('drop', (e) => {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  const el = document.getElementById(id);
  zone.append(el);
});
\`\`\`

**Event sequence:** dragstart → drag → dragenter/dragover (many) → drop → dragend

**dataTransfer** — only accessible in drag events. Stores string MIME types.`,
      whyUse: "Kanban boards, file upload zones, reorderable lists. Native feel with OS file drag from desktop.",
      whenToUse: "**HTML5 DnD** for lists/kanban/file drop. **mousedown + mousemove** for smoother custom drag (sliders, canvas) — often simpler.",
      steps: [
        { title: "draggable=true", body: "Without it, dragstart never fires on element." },
        { title: "dragover preventDefault", body: "Most common bug — drop never happens without it." },
        { title: "setData in dragstart", body: "Store id or JSON string for drop handler." },
        { title: "dragend cleanup", body: "Remove ghost styles after drag completes." },
        { title: "File drop", body: "e.dataTransfer.files in drop — no draggable needed on files." },
      ],
      example: `\`\`\`javascript
zone.addEventListener('drop', (e) => {
  e.preventDefault();
  for (const file of e.dataTransfer.files) {
    if (!file.type.startsWith('image/')) continue;
    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    zone.append(img);
  }
});
\`\`\``,
      realWorld: "Trello cards. Gmail attachments. Figma layer reorder (often custom impl). OS file → browser upload.",
      commonMistakes: `1. **Missing dragover preventDefault** — #1 bug, drop blocked
2. **Storing objects in dataTransfer** — strings only; JSON.stringify
3. **Using DnD for simple sort** — pointer events + transform often smoother
4. **No keyboard alternative** — accessibility requires non-drag path`,
      tryIt: `Two draggable items, one drop zone. On drop, move element and log id. Try dragging image file from desktop.`,
      quiz: quiz5([
        q("drop fires only if dragover calls…", ["stopPropagation", "preventDefault", "alert", "fetch"], 1),
        q("draggable attribute value for enable…", ["false", "true", "auto only", "1px"], 1),
        q("dataTransfer stores…", ["Any JS object directly", "String data by MIME type", "CSS only", "DOM nodes"], 1),
      ]),
    }
  ),

  "pointer-events": deep(
    32,
    "Pointer Events unify mouse, touch, and pen input — one set of handlers (pointerdown, pointermove, pointerup) with pointerId for multi-touch.",
    [
      "Use pointerdown/move/up instead of separate mouse/touch",
      "Track pointerId for multi-touch",
      "Call setPointerCapture for drag outside element",
      "Set touch-action CSS to control browser gestures",
    ],
    {
      whatIs: `### Unified input

\`\`\`javascript
const pad = document.querySelector('#pad');

pad.addEventListener('pointerdown', (e) => {
  pad.setPointerCapture(e.pointerId); // keep receiving events even outside pad
  startDraw(e.clientX, e.clientY);
});

pad.addEventListener('pointermove', (e) => {
  if (!pad.hasPointerCapture(e.pointerId)) return;
  continueDraw(e.clientX, e.clientY);
});

pad.addEventListener('pointerup', (e) => {
  pad.releasePointerCapture(e.pointerId);
  endDraw();
});
\`\`\`

| Property | Meaning |
|----------|---------|
| pointerId | Unique per active touch/pen/mouse |
| pointerType | 'mouse', 'touch', or 'pen' |
| pressure | 0–1 for stylus (0.5 default mouse) |
| isPrimary | First touch in multi-touch |

**touch-action: none** on element — browser won't scroll/zoom during pointer events.`,
      whyUse: "One code path for mobile and desktop. Drawing apps, sliders, custom gestures without duplicate listeners.",
      whenToUse: "**Pointer Events** for new interactive widgets. **Mouse + touch separately** only in legacy support.",
      steps: [
        { title: "pointerdown log", body: "Log pointerType on click vs touch." },
        { title: "setPointerCapture", body: "Drag outside element — still receives pointermove." },
        { title: "Multi-touch", body: "Two pointerIds — track Map of active pointers." },
        { title: "touch-action CSS", body: "none on canvas — prevent scroll while drawing." },
        { title: "releasePointerCapture", body: "Clean up on pointerup/cancel." },
      ],
      example: `\`\`\`javascript
const pointers = new Map();

el.addEventListener('pointerdown', (e) => {
  el.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
});

el.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  const prev = pointers.get(e.pointerId);
  drawLine(prev.x, prev.y, e.clientX, e.clientY);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
\`\`\``,
      realWorld: "Excalidraw, tldraw. iOS Safari drawing. Custom range sliders. Signature pads.",
      commonMistakes: `1. **No setPointerCapture** — drag stops at element boundary
2. **Forgetting touch-action** — page scrolls during drag
3. **Mixing mouse and pointer listeners** — double events
4. **Not handling pointercancel** — touch interrupted by system gesture`,
      tryIt: `Drawing pad with pointer events. Draw line following finger/mouse even outside pad bounds.`,
      quiz: quiz5([
        q("setPointerCapture ensures…", ["CSS loads", "Events continue outside element", "Form submits", "Page reloads"], 1),
        q("pointerType can be…", ["mouse, touch, or pen", "only mouse", "only CSS", "JSON"], 0),
        q("pointerId helps with…", ["Distinguishing multiple simultaneous touches", "CSS colors", "HTTP status", "Git branches"], 0),
      ]),
    }
  ),

  "keyboard-events": deep(
    30,
    "Keyboard events — keydown and keyup — let you build shortcuts, games, and accessible custom controls. Use event.key for character, event.code for physical key.",
    [
      "Listen for keydown and keyup on window or element",
      "Use event.key for character ('a', 'Enter')",
      "Use event.code for physical key (KeyA, ArrowLeft)",
      "preventDefault to override browser shortcuts carefully",
    ],
    {
      whatIs: `### keydown vs keyup

- **keydown** — key pressed (repeats if held)
- **keyup** — key released

\`\`\`javascript
document.addEventListener('keydown', (e) => {
  console.log('key:', e.key);     // 'a', 'Enter', 'ArrowLeft'
  console.log('code:', e.code);   // 'KeyA', 'Enter', 'ArrowLeft'
  console.log('Shift?', e.shiftKey);
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitForm();
  }
});
\`\`\`

| Use | Property |
|-----|----------|
| "Did user type a?" | e.key === 'a' (layout-aware) |
| "Was left arrow pressed?" | e.code === 'ArrowLeft' (layout-independent) |
| Game WASD | e.code === 'KeyW' |

**e.repeat** — true when OS auto-repeats held key.`,
      whyUse: "Keyboard shortcuts (Ctrl+S), games, accessible custom buttons with role=button + keydown Enter/Space.",
      whenToUse: "**keydown** for shortcuts and game loops. **keyup** for release detection. **input event** for text field value changes (not keydown).",
      steps: [
        { title: "Log key and code", body: "Type letters vs hold Shift — see key change, code stable." },
        { title: "Arrow keys game", body: "Move box with ArrowLeft/Right using code." },
        { title: "preventDefault", body: "Space on button role — prevent page scroll." },
        { title: "Focus target", body: "Keyboard events go to focused element — tabindex matters." },
        { title: "Modifier shortcuts", body: "e.ctrlKey && e.key === 's' — respect OS, often don't override." },
      ],
      example: `\`\`\`javascript
const player = { x: 0, y: 0 };
const SPEED = 10;

document.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft') player.x -= SPEED;
  if (e.code === 'ArrowRight') player.x += SPEED;
  if (e.code === 'ArrowUp') player.y -= SPEED;
  if (e.code === 'ArrowDown') player.y += SPEED;
  render(player);
});
\`\`\``,
      realWorld: "VS Code shortcuts. Google Docs. Slack quick switcher. Accessible modal Escape to close.",
      commonMistakes: `1. **key vs code confusion** — AZERTY layout breaks key-based movement
2. **keydown on input blocks typing** — target specific elements
3. **Overriding Ctrl+W/Ctrl+T** — users hate it; browser may ignore
4. **Forgetting focus** — shortcuts need document or focused element listener`,
      tryIt: `Move a div with arrow keys using e.code. Log e.key and e.code when typing in input — compare.`,
      quiz: quiz5([
        q("e.code represents…", ["Physical key on keyboard", "Only lowercase letter", "Mouse button", "CSS property"], 0),
        q("Held key repeats on…", ["keyup only", "keydown with e.repeat", "click", "load"], 1),
        q("Enter in text input inside form may…", ["Submit form", "Delete page", "Load CSS only", "Close browser"], 0),
      ]),
    }
  ),

  "scrolling-events": deep(
    28,
    "The scroll event fires when an element or window scrolls — use it for scroll-spy, lazy load, and progress bars, but debounce because it fires very often.",
    [
      "Attach scroll listener to window or scrollable element",
      "Read scrollTop or scrollY inside handler",
      "Use passive listeners for performance",
      "Prefer IntersectionObserver over scroll for visibility",
    ],
    {
      whatIs: `### Window scroll

\`\`\`javascript
window.addEventListener('scroll', () => {
  console.log(window.scrollY);
}, { passive: true }); // tells browser you won't preventDefault — smoother
\`\`\`

### Element scroll

\`\`\`javascript
const feed = document.querySelector('#feed');
feed.addEventListener('scroll', () => {
  const nearBottom = feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 50;
  if (nearBottom) loadMore();
});
\`\`\`

**Scroll events don't bubble** — listener must be on the scrolling element itself.

**No scroll-end event** — use debounce or scrollend (newer browsers).`,
      whyUse: "Infinite scroll, reading progress bar, sticky nav active section, parallax (careful: performance).",
      whenToUse: "**scroll** for position-dependent UI. **IntersectionObserver** for 'is element visible?' — usually better. **scrollend** for after-scroll actions.",
      steps: [
        { title: "window scroll log", body: "Log scrollY — notice many events per gesture." },
        { title: "Element scroll", body: "overflow:auto div — listen on div not window." },
        { title: "passive: true", body: "Add option — improves scroll performance." },
        { title: "Debounce", body: "Run expensive work 100ms after scroll stops." },
        { title: "IntersectionObserver", body: "Replace 'near bottom' checks when possible." },
      ],
      example: `\`\`\`javascript
const bar = document.querySelector('#progress');

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  bar.style.width = pct + '%';
}

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();
\`\`\``,
      realWorld: "Twitter/X infinite feed. Medium reading progress. DevLearn scroll-spy sidebar. Analytics scroll depth.",
      commonMistakes: `1. **Heavy work every scroll event** — jank; debounce or use CSS
2. **Listening on wrong element** — scroll doesn't bubble
3. **scroll for visibility** — IntersectionObserver is cleaner
4. **Forgetting mobile address bar** — innerHeight changes affect calculations`,
      tryIt: `Progress bar at top width = scroll %. Log scroll event count — add debounce and compare.`,
      quiz: quiz5([
        q("scroll event bubbles…", ["Yes always", "No", "Only on mobile", "To form only"], 1),
        q("passive: true tells browser…", ["Handler won't call preventDefault", "Event is fake", "CSS required", "No JS allowed"], 0),
        q("For 'element entered viewport' prefer…", ["IntersectionObserver", "setInterval only", "alert", "innerHTML"], 0),
      ]),
    }
  ),

  "form-properties-methods": deep(
    30,
    "HTML forms expose elements, validation, and methods — form.elements, checkValidity(), requestSubmit(), and reset() are the programmatic API.",
    [
      "Access named fields via form.elements.name",
      "Use checkValidity and reportValidity",
      "Submit programmatically with requestSubmit()",
      "Reset fields with form.reset()",
    ],
    {
      whatIs: `### Form as API object

\`\`\`javascript
const form = document.querySelector('#signup');

// Named inputs — <input name="email">
console.log(form.elements.email.value);
console.log(form.email.value); // shorthand also works

// All controls
for (const el of form.elements) {
  console.log(el.name, el.value);
}

// Methods
form.reset();              // restore defaults
form.requestSubmit();      // fire submit event + validation (preferred)
// form.submit();          // bypasses submit listeners — avoid!

// Validation
if (!form.checkValidity()) {
  form.reportValidity();   // show native browser messages
  return;
}
\`\`\`

**form.elements** — HTMLFormControlsCollection (array-like + named access).

**fieldset.disabled** — disables all nested controls.`,
      whyUse: "Multi-step wizards, programmatic submit after async validation, reading all fields without querySelector each one.",
      whenToUse: "**elements** for named fields. **requestSubmit** to trigger validation flow. **checkValidity** before fetch.",
      steps: [
        { title: "elements.email", body: "Read/write named input through form.elements." },
        { title: "Loop elements", body: "Log all name/value pairs on submit." },
        { title: "checkValidity", body: "Add required attribute — fail validation." },
        { title: "requestSubmit vs submit", body: "requestSubmit runs listeners; submit() skips them." },
        { title: "reset", body: "Button type=reset or form.reset() clears to defaults." },
      ],
      example: `\`\`\`javascript
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const payload = Object.fromEntries(new FormData(form));
  await fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
});
\`\`\``,
      realWorld: "Checkout forms. Admin dashboards. DevLearn quiz forms. Stripe Elements alongside native validation.",
      commonMistakes: `1. **form.submit()** — skips your submit handler
2. **Missing name attributes** — excluded from FormData and elements
3. **Only validating in JS** — duplicate HTML required/minlength for UX
4. **Disabled fields not submitted** — expected, but surprises API design`,
      tryIt: `Form with email (required) and age. Button calls checkValidity — show reportValidity on fail. requestSubmit on pass.`,
      quiz: quiz5([
        q("form.elements.email accesses…", ["Named input in form", "CSS rule", "Window object", "Script tag"], 0),
        q("requestSubmit vs submit()…", ["Same — both fire listeners", "requestSubmit fires submit event", "submit adds CSS", "Neither works"], 1),
        q("checkValidity returns false when…", ["HTML constraints fail", "CSS invalid", "fetch fails", "Tab closes"], 0),
      ]),
    }
  ),

  "focus-blur": deep(
    28,
    "focus and blur track which element receives keyboard input — focusin/focusout bubble, making them ideal for form-wide focus styling and validation UX.",
    [
      "Handle focus and blur on inputs",
      "Use focusin/focusout for bubbling form listeners",
      "Move focus programmatically with element.focus()",
      "Manage tabindex for custom focus order",
    ],
    {
      whatIs: `### Focus events

| Event | Bubbles |
|-------|---------|
| focus | No |
| blur | No |
| focusin | Yes |
| focusout | Yes |

\`\`\`javascript
const input = document.querySelector('#email');

input.addEventListener('focus', () => {
  input.classList.add('ring');
});
input.addEventListener('blur', () => {
  input.classList.remove('ring');
  validateEmail(input.value);
});

// One listener for whole form
form.addEventListener('focusin', (e) => {
  if (e.target.matches('input, textarea')) {
    e.target.closest('.field')?.classList.add('active');
  }
});
\`\`\`

**element.focus()** — programmatic focus (modals, error fields).
**element.blur()** — remove focus.
**tabindex="0"** — make div focusable. **tabindex="-1"** — programmatic only.`,
      whyUse: "Validation on blur. Search autocomplete on focus. Modal trap focus. Accessibility — keyboard users need visible focus.",
      whenToUse: "**blur** for validate-after-edit. **focusin** on form for delegated styling. **focus()** after opening modal.",
      steps: [
        { title: "focus/blur class", body: "Input border highlight on focus." },
        { title: "focusin delegation", body: "Form-level listener highlights active field wrapper." },
        { title: "focus() on load", body: "Autofocus first input — don't overuse on mobile." },
        { title: "tabindex", body: "Custom button div needs tabindex=0 and keydown Enter." },
        { title: "Modal focus trap", body: "Focus first focusable, Tab cycles inside." },
      ],
      example: `\`\`\`javascript
dialog.addEventListener('close', () => triggerButton.focus());

openBtn.addEventListener('click', () => {
  dialog.showModal();
  dialog.querySelector('input')?.focus();
});
\`\`\``,
      realWorld: "Login form error focus. Google search focus on '/'. Slack message box. WCAG focus indicators.",
      commonMistakes: `1. **focus for validation only on submit** — blur validation gives earlier feedback
2. **Removing focus outline in CSS** — accessibility violation
3. **Autofocus everywhere** — disorienting on mobile
4. **focus vs focusin** — form delegation needs focusin`,
      tryIt: `Input highlights on focus, validates email on blur. Form focusin adds 'active' class to parent .field.`,
      quiz: quiz5([
        q("focusin bubbles…", ["Yes", "No", "Only on buttons", "Never"], 0),
        q("tabindex=\"0\" on div…", ["Makes it focusable in tab order", "Hides element", "Submits form", "Loads script"], 0),
        q("element.focus()…", ["Moves keyboard focus to element", "Deletes element", "Runs CSS", "Closes tab"], 0),
      ]),
    }
  ),

  "change-input-events": deep(
    30,
    "input fires on every keystroke; change fires when value commits — on blur for text, immediately for select/checkbox. paste is input's cousin for clipboard.",
    [
      "Use input for live search and character counters",
      "Use change for select, checkbox, and committed text",
      "Handle paste for sanitization or auto-format",
      "Know change doesn't fire per keystroke on text inputs",
    ],
    {
      whatIs: `### input vs change

| Event | Text input | Checkbox | Select |
|-------|------------|----------|--------|
| input | Every keystroke | — | — |
| change | On blur if changed | Immediately on toggle | Immediately on pick |

\`\`\`javascript
const search = document.querySelector('#search');
const counter = document.querySelector('#count');

search.addEventListener('input', (e) => {
  counter.textContent = e.target.value.length;
  filterResults(e.target.value);
});

select.addEventListener('change', (e) => {
  console.log('Selected:', e.target.value);
});

checkbox.addEventListener('change', (e) => {
  console.log('Checked:', e.target.checked);
});
\`\`\`

### paste

\`\`\`javascript
input.addEventListener('paste', (e) => {
  const text = e.clipboardData.getData('text');
  if (!/^\\d+$/.test(text)) e.preventDefault();
});
\`\`\``,
      whyUse: "Live search, character limits, tag inputs, masked phone fields, WYSIWYG paste cleanup.",
      whenToUse: "**input** for reactive UI while typing. **change** for dropdowns and 'final' value. **paste** to validate/transform clipboard.",
      steps: [
        { title: "input counter", body: "Span updates length on every keystroke." },
        { title: "change on select", body: "Log value when option picked — not on every key." },
        { title: "change on checkbox", body: "Toggle fires change immediately." },
        { title: "paste filter", body: "Block non-numeric paste in number field." },
        { title: "Debounce input", body: "Search API 300ms after typing stops." },
      ],
      example: `\`\`\`javascript
let timer;
search.addEventListener('input', (e) => {
  clearTimeout(timer);
  const q = e.target.value.trim();
  timer = setTimeout(() => {
    if (q.length < 2) return;
    fetchResults(q);
  }, 300);
});
\`\`\``,
      realWorld: "Google search suggest. Twitter compose counter. Phone mask inputs. Notion paste handling.",
      commonMistakes: `1. **change for live search** — only fires on blur for text; use input
2. **input without debounce on API** — floods server
3. **Ignoring paste** — users bypass keypress validation via paste
4. **Forgetting e.target.value** — read from event target`,
      tryIt: `Text input: live character count (input). Select: log on change. Paste digits-only into numeric field.`,
      quiz: quiz5([
        q("input event on text field fires…", ["On blur only", "On each keystroke", "On page load", "On CSS change"], 1),
        q("checkbox change fires…", ["On blur only", "Immediately when toggled", "Never", "On scroll"], 1),
        q("paste event gives clipboard via…", ["e.clipboardData", "localStorage", "fetch", "CSS"], 0),
      ]),
    }
  ),

  "page-lifecycle-events": deep(
    30,
    "Page lifecycle events mark when HTML is parsed, resources loaded, and the user leaves — DOMContentLoaded, load, beforeunload, and visibilitychange.",
    [
      "Run DOM scripts on DOMContentLoaded",
      "Wait for images on window load",
      "Warn user with beforeunload on unsaved changes",
      "Pause work on visibilitychange hidden",
    ],
    {
      whatIs: `### Loading timeline

\`\`\`
HTML parsing starts
    ↓
DOMContentLoaded  ← DOM ready, defer scripts run, images may still load
    ↓
load              ← all resources (images, styles) loaded
\`\`\`

\`\`\`javascript
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM ready — safe to query elements');
  initApp();
});

window.addEventListener('load', () => {
  console.log('All images/styles loaded');
  hideLoadingSpinner();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseVideo();
  else resumeVideo();
});

window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges) {
    e.preventDefault();
    e.returnValue = ''; // triggers browser confirm dialog
  }
});
\`\`\``,
      whyUse: "Init timing bugs are common — DOMContentLoaded vs load matters. Tab visibility saves battery. Unsaved work warnings.",
      whenToUse: "**DOMContentLoaded** for DOM setup. **load** when need full assets. **visibilitychange** pause timers/video. **beforeunload** sparingly for dirty forms.",
      steps: [
        { title: "DOMContentLoaded", body: "Log when DOM ready — before images finish." },
        { title: "load event", body: "Log after — compare timing in Network-throttled demo." },
        { title: "visibilitychange", body: "Tab away — log document.hidden true." },
        { title: "beforeunload", body: "Dirty flag — refresh shows leave confirm." },
        { title: "defer scripts", body: "DOMContentLoaded waits for defer scripts (next lesson)." },
      ],
      example: `\`\`\`javascript
let dirty = false;
editor.addEventListener('input', () => { dirty = true; });

form.addEventListener('submit', () => { dirty = false; });

window.addEventListener('beforeunload', (e) => {
  if (!dirty) return;
  e.preventDefault();
  e.returnValue = '';
});
\`\`\``,
      realWorld: "Google Docs unsaved warning. YouTube pauses on tab hide. Analytics page load timing. SPA still uses DOMContentLoaded for boot.",
      commonMistakes: `1. **load when DOMContentLoaded enough** — delays interactivity
2. **beforeunload abuse** — annoying ads used this; browsers restrict custom text
3. **Heavy work on beforeunload** — unreliable, may not run
4. **Ignoring visibilitychange** — animations drain battery in background tabs`,
      tryIt: `Log DOMContentLoaded vs load timestamps. Toggle dirty flag — beforeunload warns on refresh.`,
      quiz: quiz5([
        q("DOMContentLoaded fires when…", ["DOM parsed, defer scripts done", "Every image loaded", "User clicks", "CSS deleted"], 0),
        q("document.hidden true when…", ["Tab in background", "DOM ready", "Form valid", "fetch done"], 0),
        q("beforeunload is for…", ["Unsaved changes warning", "Loading images", "JSON parse", "CSS animation"], 0),
      ]),
    }
  ),

  "async-defer-scripts": deep(
    28,
    "Script loading order shapes when your code runs — async and defer change parse-blocking behavior. Pick the right one for analytics vs app bundle.",
    [
      "Compare default, async, and defer script behavior",
      "Know defer preserves document order",
      "Know async runs as soon as downloaded",
      "Place scripts correctly in HTML",
    ],
    {
      whatIs: `### Three ways to load external scripts

\`\`\`html
<script src="a.js"></script>           <!-- blocks HTML parse until done -->
<script defer src="b.js"></script>     <!-- download parallel, run after HTML parse, order preserved -->
<script async src="c.js"></script>     <!-- download parallel, run ASAP, order NOT guaranteed -->
\`\`\`

| | Blocks parse? | Run order | Best for |
|---|---------------|-----------|----------|
| (none) | Yes | Order | Legacy — avoid |
| defer | No | Document order | App bundles, modules |
| async | No | First-ready wins | Analytics, ads, independent widgets |

\`\`\`html
<!-- Modern app pattern -->
<script defer src="app.js"></script>

<!-- Independent tracker -->
<script async src="analytics.js"></script>

<!-- ES modules are defer by default -->
<script type="module" src="main.js"></script>
\`\`\`

**type="module"** — automatically deferred, strict mode, import/export.`,
      whyUse: "Wrong script tag blocks first paint. defer is default mental model for app JS. async for third-party snippets.",
      whenToUse: "**defer** main app code at end of body or head. **async** independent scripts. **module** for modern bundled apps.",
      steps: [
        { title: "Blocking script", body: "Large sync script in head — watch slow first paint." },
        { title: "defer order", body: "defer a.js then b.js — b always after a." },
        { title: "async race", body: "Two async scripts — unpredictable order." },
        { title: "DOMContentLoaded + defer", body: "Deferred scripts run before DOMContentLoaded." },
        { title: "module", body: "type=module — defer default, top-level await allowed." },
      ],
      example: `\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <script defer src="/js/vendor.js"></script>
  <script defer src="/js/app.js"></script>
</head>
<body>
  <div id="root"></div>
  <!-- app.js runs after parse, before DOMContentLoaded -->
</body>
</html>
\`\`\``,
      realWorld: "Google Analytics async snippet. Vite/Webpack output with defer. Next.js script component strategies.",
      commonMistakes: `1. **async for dependent scripts** — b.js may run before a.js
2. **Sync script in head** — blocks rendering
3. **Inline script expecting async external** — race condition
4. **Mixing defer and document.write** — document.write breaks with async parsing`,
      tryIt: `Three script tags — log order with default vs defer vs async. Predict before running.`,
      quiz: quiz5([
        q("defer scripts run…", ["Before HTML parse", "After HTML parse in order", "Never", "Only on click"], 1),
        q("async scripts preserve order…", ["Yes always", "No — first downloaded runs first", "Only in CSS", "Only modules"], 1),
        q("type=\"module\" scripts are…", ["Deferred by default", "Blocking always", "CSS only", "Invalid HTML"], 0),
      ]),
    }
  ),

  "resource-loading": deep(
    28,
    "Images, scripts, and stylesheets fire load and error events — track when assets succeed or fail for spinners, fallbacks, and lazy loading.",
    [
      "Use onload and onerror on img elements",
      "Detect already-cached images with complete property",
      "Handle script load failures",
      "Show placeholders until resources load",
    ],
    {
      whatIs: `### Image loading

\`\`\`javascript
const img = document.querySelector('#hero');

img.addEventListener('load', () => {
  img.classList.add('loaded');
  hideSpinner();
});

img.addEventListener('error', () => {
  img.src = '/fallback.png';
  console.error('Hero image failed');
});

// Already cached before listener attached?
if (img.complete && img.naturalWidth > 0) {
  hideSpinner();
} else {
  showSpinner();
}
\`\`\`

### Script loading

\`\`\`javascript
const script = document.createElement('script');
script.src = '/widget.js';
script.onload = () => initWidget();
script.onerror = () => showError('Widget failed to load');
document.head.append(script);
\`\`\`

**naturalWidth/naturalHeight** — intrinsic image dimensions after load.`,
      whyUse: "Skeleton screens, lazy load fade-in, CDN fallback, dynamic import error UI.",
      whenToUse: "**load/error** on dynamically added resources. **complete** check for cache race. **link.onload** for CSS (limited browser support — often use load event on img).",
      steps: [
        { title: "img onload", body: "Fade in image when load fires." },
        { title: "onerror fallback", body: "Swap to placeholder on broken URL." },
        { title: "complete check", body: "Handle cached image before listener added." },
        { title: "Dynamic script", body: "createElement script, onload callback." },
        { title: "decode()", body: "await img.decode() before showing — avoids flash." },
      ],
      example: `\`\`\`javascript
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function showAvatar(url) {
  try {
    const img = await loadImage(url);
    avatar.replaceChildren(img);
  } catch {
    avatar.textContent = '?';
  }
}
\`\`\``,
      realWorld: "Medium image blur-up. E-commerce product galleries. Lazy-loaded avatars. Dynamic SDK loading (Stripe, maps).",
      commonMistakes: `1. **Listener after cached load** — spinner stuck; check complete
2. **No error handler** — broken image icon forever
3. **Infinite error loop** — fallback also fails, triggers error again
4. **Assuming CSS onload everywhere** — inconsistent; use different patterns`,
      tryIt: `Img with spinner until load. Bad URL triggers fallback. Test with cached image — complete check.`,
      quiz: quiz5([
        q("img.complete true means…", ["Image finished loading attempt", "CSS loaded", "Form valid", "JS parsed"], 0),
        q("onerror on img should…", ["Always ignore", "Provide fallback or message", "Delete document", "Stop all JS"], 1),
        q("Dynamic script onload fires when…", ["Script downloaded and executed", "HTML parsed only", "User scrolls", "CSS animates"], 0),
      ]),
    }
  ),

  "mutation-observer": deep(
    32,
    "MutationObserver watches DOM changes — childList, attributes, characterData — and batches callbacks. Frameworks and editor plugins use it instead of polling.",
    [
      "Create MutationObserver with callback",
      "Configure childList, attributes, subtree options",
      "Disconnect observer when done",
      "Use for third-party DOM you don't control",
    ],
    {
      whatIs: `### Watch DOM mutations

\`\`\`javascript
const target = document.querySelector('#feed');

const observer = new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === 'childList') {
      console.log('Added:', m.addedNodes.length);
      console.log('Removed:', m.removedNodes.length);
    }
    if (m.type === 'attributes') {
      console.log('Attr changed:', m.attributeName, m.target);
    }
  }
});

observer.observe(target, {
  childList: true,    // add/remove children
  attributes: true,   // attribute changes
  attributeFilter: ['class', 'data-id'],
  subtree: true,      // watch descendants too
  characterData: false
});

// Later — stop watching
observer.disconnect();
\`\`\`

Callbacks are **microtasks** — batched after DOM change, before paint.`,
      whyUse: "React DevTools, Grammarly overlay, analytics on dynamic content, polyfills, syncing with non-React widgets.",
      whenToUse: "**Third-party** injects DOM. **Contenteditable** sync. **Not** for your own React state — use React.",
      steps: [
        { title: "childList watch", body: "appendChild triggers callback — log added nodes." },
        { title: "attributes", body: "classList.add triggers attribute mutation." },
        { title: "subtree", body: "Watch parent including nested changes." },
        { title: "disconnect", body: "Stop observer on SPA route change." },
        { title: "Performance", body: "Narrow subtree and filters — broad observe is expensive." },
      ],
      example: `\`\`\`javascript
const observer = new MutationObserver(() => {
  syncToolbarWithSelection();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});

function onRouteChange() {
  observer.disconnect();
}
\`\`\``,
      realWorld: "Browser extensions injecting UI. WYSIWYG editors. Lazy hydration detectors. A/B test tools watching DOM.",
      commonMistakes: `1. **Observing entire document.body subtree** — performance hit
2. **Forgetting disconnect** — memory leak on SPA navigation
3. **Mutating DOM inside callback** — infinite loop risk
4. **Using instead of framework state** — wrong tool for own components`,
      tryIt: `Observe ul — log when li added/removed. Toggle class on child — log attribute change.`,
      quiz: quiz5([
        q("MutationObserver detects…", ["DOM tree changes", "HTTP requests", "CSS files on disk", "Git commits"], 0),
        q("subtree: true means…", ["Watch descendant nodes too", "Delete tree", "Only attributes", "No callback"], 0),
        q("Stop observing with…", ["observer.disconnect()", "delete DOM", "preventDefault", "localStorage.clear"], 0),
      ]),
    }
  ),

  "selection-range": deep(
    30,
    "Selection APIs control highlighted text — window.getSelection() for page text, selectionStart/End for inputs, and Range for precise control.",
    [
      "Read/write input selectionStart and selectionEnd",
      "Use window.getSelection() for page text",
      "Create Range objects for partial selections",
      "Build editor toolbar bold/insert features",
    ],
    {
      whatIs: `### Input / textarea

\`\`\`javascript
const input = document.querySelector('#code');

input.selectionStart; // caret start
input.selectionEnd;   // caret end

// Select all
input.select();

// Select characters 2–5
input.setSelectionRange(2, 5);

// Insert at caret
const start = input.selectionStart;
const end = input.selectionEnd;
const val = input.value;
input.value = val.slice(0, start) + 'INSERT' + val.slice(end);
input.setSelectionRange(start + 6, start + 6);
\`\`\`

### Page content

\`\`\`javascript
const sel = window.getSelection();
console.log(sel.toString()); // highlighted text

const range = document.createRange();
range.selectNodeContents(document.querySelector('#para'));
sel.removeAllRanges();
sel.addRange(range);
\`\`\``,
      whyUse: "Code editors, mention autocomplete (@user), rich text toolbars, copy selected text buttons.",
      whenToUse: "**selectionStart/End** for inputs. **getSelection** for contenteditable and page copy. **Range** for complex selections.",
      steps: [
        { title: "Log selection", body: "Select text in input — log start/end on mouseup." },
        { title: "select()", body: "Button selects all input text." },
        { title: "setSelectionRange", body: "Highlight substring programmatically." },
        { title: "getSelection", body: "Log selected text from paragraph." },
        { title: "contenteditable", body: "Same getSelection API — different DOM context." },
      ],
      example: `\`\`\`javascript
copyBtn.addEventListener('click', async () => {
  const text = input.value.slice(
    input.selectionStart,
    input.selectionEnd
  );
  if (!text) return;
  await navigator.clipboard.writeText(text);
});
\`\`\``,
      realWorld: "VS Code editor selections. Twitter compose @mentions. Google Docs formatting. Monaco editor API.",
      commonMistakes: `1. **getSelection on input** — use selectionStart for inputs
2. **Forgetting setSelectionRange after value change** — caret jumps to end
3. **Selection lost on button mousedown** — preventDefault on mousedown of toolbar
4. **Cross-browser Range quirks** — test contenteditable carefully`,
      tryIt: `Input shows selectionStart/End on select. Button copies selected portion to clipboard.`,
      quiz: quiz5([
        q("input selection uses…", ["selectionStart/End", "getSelection only", "scrollY", "innerHTML"], 0),
        q("window.getSelection().toString() returns…", ["Highlighted page text", "Input value always", "CSS", "URL"], 0),
        q("setSelectionRange sets…", ["Caret/selection in input", "Window size", "Cookie", "fetch header"], 0),
      ]),
    }
  ),

  "popups-window-methods": deep(
    28,
    "window.open creates new browser windows or tabs — popup blockers and UX guidelines mean you should use them sparingly, usually only in direct response to user clicks.",
    [
      "Open windows with window.open(url, target, features)",
      "Understand popup blocker rules",
      "Close with window.close() on windows you opened",
      "Prefer links and SPA routing over popups",
    ],
    {
      whatIs: `### window.open

\`\`\`javascript
// Usually must be direct result of user click — else blocked
btn.addEventListener('click', () => {
  const popup = window.open(
    'https://example.com/oauth',
    'oauth',
    'width=500,height=600,noopener'
  );

  if (!popup) {
    alert('Popup blocked — allow popups for this site');
    return;
  }
});

// Close window you opened (or window opened itself)
popup.close();
window.close(); // only works on script-opened windows
\`\`\`

**noopener** — prevents new window accessing window.opener (security).
**noreferrer** — also hides referrer.

| target | Behavior |
|--------|----------|
| '_blank' | New tab/window |
| named | Reuse window with that name |`,
      whyUse: "OAuth login flows, print preview, payment provider windows, legacy admin tools.",
      whenToUse: "**OAuth** popup from click handler. **Avoid** for ads and unsolicited windows. **Prefer** same-tab navigation or modal.",
      steps: [
        { title: "Click-gated open", body: "open from click — works. open from setTimeout — blocked." },
        { title: "Check null", body: "window.open returns null if blocked." },
        { title: "noopener", body: "Always use for external URLs — tabnabbing prevention." },
        { title: "close()", body: "OAuth callback page calls window.close()." },
        { title: "Modern alt", body: "Same-tab OAuth redirect flow more common today." },
      ],
      example: `\`\`\`javascript
loginBtn.addEventListener('click', () => {
  const w = window.open('/auth/google', 'oauth', 'width=480,height=640');
  if (!w) {
    // Fallback — same tab redirect
    location.href = '/auth/google';
  }
});
\`\`\``,
      realWorld: "Sign in with Google popup. PayPal checkout window. PDF print preview. Banks' 3D Secure flows.",
      commonMistakes: `1. **open not from user gesture** — popup blocked
2. **No noopener** — security vulnerability (tabnabbing)
3. **Popup for normal navigation** — bad UX, blocked
4. **close() on main tab** — ignored by browser`,
      tryIt: `Button opens small window with features string. setTimeout open — observe blocker. Log null return.`,
      quiz: quiz5([
        q("Popups usually require…", ["User click gesture", "Page scroll", "CSS load", "midnight"], 0),
        q("noopener prevents…", ["New window accessing opener", "CSS", "JSON parse", "Images"], 0),
        q("window.open blocked returns…", ["null", "true", "document", "throws always"], 0),
      ]),
    }
  ),

  "cross-window-communication": deep(
    32,
    "postMessage is the safe way for windows and iframes to talk across origins — always verify event.origin before trusting data.",
    [
      "Send messages with targetWindow.postMessage(data, origin)",
      "Listen with message event on window",
      "Validate event.origin and event.source",
      "Communicate with embedded iframe widgets",
    ],
    {
      whatIs: `### Parent ↔ iframe / popup

\`\`\`javascript
// Parent sends to iframe
const iframe = document.querySelector('iframe');
iframe.contentWindow.postMessage(
  { type: 'SET_THEME', theme: 'dark' },
  'https://widget.example.com'  // target origin — NOT '*'
);

// Child iframe receives
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://parent.example.com') return;
  if (event.data?.type === 'SET_THEME') {
    applyTheme(event.data.theme);
  }
});

// Child replies to parent
window.parent.postMessage({ type: 'READY' }, 'https://parent.example.com');
\`\`\`

**structured clone** — postMessage copies objects (no functions).

**target origin '\\*'** — any origin can receive — avoid for sensitive data.`,
      whyUse: "Stripe embed, YouTube iframe API, OAuth callback communication, micro-frontend shells.",
      whenToUse: "**iframe widgets** from different domains. **Popup OAuth** notifying opener. **Never** skip origin check.",
      steps: [
        { title: "Basic postMessage", body: "Parent/child log messages — same origin first." },
        { title: "origin check", body: "Reject messages from wrong event.origin." },
        { title: "Specific target origin", body: "Replace '*' with exact parent URL." },
        { title: "Message schema", body: "Use type field — switch on event.data.type." },
        { title: "source check", body: "Verify event.source is expected iframe window." },
      ],
      example: `\`\`\`javascript
const ALLOWED = 'https://app.devlearn.com';

window.addEventListener('message', (e) => {
  if (e.origin !== ALLOWED) return;
  if (e.data?.type !== 'LESSON_COMPLETE') return;

  markProgress(e.data.slug);
});
\`\`\``,
      realWorld: "CodePen embeds. Stripe Elements. Disqus comments iframe. VS Code web worker messaging (different API, same idea).",
      commonMistakes: `1. **No origin validation** — XSS via malicious iframe
2. **targetOrigin '*'** — data leak to any embedder
3. **Trusting event.data without schema** — prototype pollution risks
4. **Confusing with WebSocket** — postMessage is same-browser windows only`,
      tryIt: `Parent iframe postMessage with type field. Child validates origin (use location.origin), replies READY.`,
      quiz: quiz5([
        q("Always verify…", ["event.origin", "event.type CSS", "scrollY", "innerHTML"], 0),
        q("postMessage target origin '*' …", ["Safest option", "Allows any receiver — risky", "Required always", "Blocks message"], 1),
        q("iframe.contentWindow.postMessage sends…", ["Message into iframe", "HTTP request", "CSS file", "Cookie"], 0),
      ]),
    }
  ),

  "clickjacking": deep(
    26,
    "Clickjacking tricks users into clicking invisible overlays — attackers embed your site in a transparent iframe. Defend with X-Frame-Options and CSP frame-ancestors.",
    [
      "Explain the transparent iframe overlay attack",
      "Set X-Frame-Options DENY or SAMEORIGIN",
      "Use CSP frame-ancestors directive",
      "Know why sensitive actions need frame busting",
    ],
    {
      whatIs: `### The attack

1. Attacker embeds **your bank site** in invisible iframe
2. Places fake "Win prize!" button **exactly over** your "Transfer" button
3. User thinks they click prize — actually confirms bank transfer

\`\`\`html
<!-- Attacker page -->
<iframe src="https://bank.com/transfer" style="opacity:0; position:absolute"></iframe>
<button style="position:absolute; top:200px">Click for free iPhone!</button>
\`\`\`

### Defenses (server headers)

\`\`\`http
X-Frame-Options: DENY
# or allow same site only:
X-Frame-Options: SAMEORIGIN

Content-Security-Policy: frame-ancestors 'self'
# or block all embedding:
Content-Security-Policy: frame-ancestors 'none'
\`\`\`

**frame-ancestors** (CSP) is modern replacement — more flexible than X-Frame-Options.

Client-side \`if (top !== self) top.location = self.location\` — weak alone; headers are real fix.`,
      whyUse: "Security requirement for login, payment, account settings. Compliance and user trust.",
      whenToUse: "**DENY/frame-ancestors 'none'** for sensitive apps. **SAMEORIGIN** if you embed own pages. **Allowlist** specific partners in CSP.",
      steps: [
        { title: "Understand overlay", body: "Diagram invisible iframe + decoy button." },
        { title: "X-Frame-Options", body: "Set on server — browser refuses to render in iframe." },
        { title: "CSP frame-ancestors", body: "Prefer over XFO for fine-grained control." },
        { title: "Test embed", body: "Try iframe your app — should be blocked with headers." },
        { title: "Legitimate embeds", body: "YouTube needs embed — uses allowlist CSP." },
      ],
      example: `\`\`\`http
# Next.js / Express response headers
Content-Security-Policy: frame-ancestors 'self' https://trusted-partner.com;
X-Frame-Options: SAMEORIGIN
\`\`\``,
      realWorld: "Every major bank. Google Login. Facebook Like button embed policies. OWASP Top 10 client-side risks.",
      commonMistakes: `1. **JS-only frame busting** — attacker disables with sandbox tricks
2. **SAMEORIGIN on multi-subdomain** — a.evil.com embeds b.evil.com
3. **Forgetting admin panels** — high value targets
4. **Conflicting XFO and CSP** — know which browser prefers`,
      tryIt: `Research DevTools Network headers on a major site. Document X-Frame-Options or frame-ancestors value.`,
      quiz: quiz5([
        q("Clickjacking uses…", ["Invisible iframe overlay", "SQL injection", "CSS colors only", "Git merge"], 0),
        q("X-Frame-Options: DENY…", ["Blocks all framing", "Allows any site", "Loads faster", "Enables cookies"], 0),
        q("frame-ancestors is in…", ["Content-Security-Policy", "package.json", "CSS file", "robots.txt"], 0),
      ]),
    }
  ),

  "arraybuffer": deep(
    32,
    "ArrayBuffer is raw binary memory in JavaScript — typed arrays like Uint8Array are views into that buffer for files, images, WebGL, and network protocols.",
    [
      "Create ArrayBuffer with byte length",
      "Use Uint8Array and other typed views",
      "Share one buffer across multiple views",
      "Understand byteLength vs view length",
    ],
    {
      whatIs: `### Raw bytes

\`\`\`javascript
const buffer = new ArrayBuffer(8); // 8 bytes raw memory
console.log(buffer.byteLength);    // 8

const bytes = new Uint8Array(buffer);
bytes[0] = 255;
bytes[1] = 72; // ASCII 'H'

const floats = new Float32Array(buffer); // shares same memory — careful!
console.log(bytes[0]); // may change if float view writes

// Copy buffer
const copy = buffer.slice(0, 4); // new ArrayBuffer, copies bytes
\`\`\`

| Typed array | Bytes per element |
|-------------|-------------------|
| Uint8Array | 1 |
| Uint16Array | 2 |
| Uint32Array | 4 |
| Float32Array | 4 |
| Float64Array | 8 |

**ArrayBuffer** — opaque container. **Typed arrays** — lenses to read/write numbers.`,
      whyUse: "File parsing, image pixels, WebGL vertices, WebSocket binary frames, crypto APIs.",
      whenToUse: "**Uint8Array** for byte streams. **Float32Array** for 3D math. **DataView** for mixed-endian manual reads.",
      steps: [
        { title: "Allocate buffer", body: "new ArrayBuffer(16), log byteLength." },
        { title: "Uint8Array view", body: "Write bytes 0–255, read back." },
        { title: "Shared memory", body: "Two views on same buffer — writes visible to both." },
        { title: "slice copy", body: "buffer.slice — independent copy." },
        { title: "From fetch", body: "await res.arrayBuffer() — network bytes." },
      ],
      example: `\`\`\`javascript
async function sha256File(file) {
  const buffer = await file.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', buffer);
  return new Uint8Array(hash);
}
\`\`\``,
      realWorld: "Canvas image data. PDF.js rendering. Socket.io binary. WASM linear memory.",
      commonMistakes: `1. **Confusing length** — Uint8Array.length is elements, not bytes (unless 1 byte each)
2. **Overlapping views with different types** — aliasing bugs
3. **Treating buffer as array** — not iterable without view
4. **Huge allocations** — crash tab; stream large files`,
      tryIt: `Create 8-byte buffer, write 'Hi' ASCII via Uint8Array, log bytes. fetch().arrayBuffer() on small binary.`,
      quiz: quiz5([
        q("ArrayBuffer stores…", ["Raw binary bytes", "DOM nodes", "CSS rules", "JSON only"], 0),
        q("Uint8Array element size…", ["1 byte", "4 bytes always", "8 bytes always", "0 bytes"], 0),
        q("buffer.slice creates…", ["Copy of byte range", "CSS class", "Promise", "DOM element"], 0),
      ]),
    }
  ),

  "textencoder-decoder": deep(
    28,
    "TextEncoder and TextDecoder convert between JavaScript strings and UTF-8 bytes — the bridge between text and ArrayBuffer in fetch, crypto, and WebSockets.",
    [
      "Encode strings with TextEncoder.encode()",
      "Decode bytes with TextDecoder.decode()",
      "Handle UTF-8 in binary protocols",
      "Combine with Uint8Array for file text",
    ],
    {
      whatIs: `\`\`\`javascript
const encoder = new TextEncoder();
const decoder = new TextDecoder(); // default utf-8

const bytes = encoder.encode('Hello 🌍');
console.log(bytes); // Uint8Array — UTF-8 bytes

const back = decoder.decode(bytes);
console.log(back); // 'Hello 🌍'

// Partial decode from buffer
const buffer = new ArrayBuffer(10);
const view = new Uint8Array(buffer);
view.set(encoder.encode('Hi'));
decoder.decode(view); // 'Hi'
\`\`\`

**encode()** returns **Uint8Array** (not ArrayBuffer directly).
**decode()** accepts Uint8Array or ArrayBuffer.

\`\`\`javascript
// Streaming decode (large chunks)
const dec = new TextDecoder();
dec.decode(chunk1, { stream: true });
dec.decode(chunk2, { stream: true });
dec.decode(chunk3); // flush
\`\`\``,
      whyUse: "WebSocket text frames as bytes, crypto sign/verify on strings, custom binary file formats with text headers.",
      whenToUse: "**TextEncoder** before sending string as binary. **TextDecoder** after reading bytes. **FileReader** alternative for files (see file-filereader).",
      steps: [
        { title: "Round trip", body: "encode string, decode bytes, compare." },
        { title: "Emoji bytes", body: "Log byte length — emoji is multi-byte UTF-8." },
        { title: "decode fetch", body: "res.arrayBuffer() then decoder.decode." },
        { title: "stream option", body: "Multi-chunk decode with stream: true." },
        { title: "Encoding label", body: "new TextDecoder('utf-8') — others rarely needed." },
      ],
      example: `\`\`\`javascript
async function postJsonAsUtf8(url, obj) {
  const body = new TextEncoder().encode(JSON.stringify(obj));
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
}
\`\`\``,
      realWorld: "WebSocket protocols. WASM string passing. Node Buffer similar role. gRPC-web binary headers.",
      commonMistakes: `1. **Assuming 1 char = 1 byte** — UTF-8 multi-byte
2. **Forgetting encode returns Uint8Array** — not ArrayBuffer
3. **Wrong encoding** — legacy Latin1 vs UTF-8 mojibake
4. **Using for huge files** — stream with decode stream option`,
      tryIt: `Encode your name — log byte length. Decode Uint8Array back. Compare emoji vs ASCII byte counts.`,
      quiz: quiz5([
        q("TextEncoder.encode returns…", ["Uint8Array", "String", "DOM node", "Promise"], 0),
        q("Default TextDecoder encoding…", ["UTF-8", "ASCII only", "Base64", "JSON"], 0),
        q("Emoji in UTF-8 uses…", ["Multiple bytes", "Always 1 byte", "No bytes", "CSS"], 0),
      ]),
    }
  ),

  "blob": deep(
    30,
    "Blob (Binary Large Object) represents immutable file-like data in memory — combine with URL.createObjectURL for previews and FormData for uploads.",
    [
      "Create Blob from strings or typed arrays",
      "Set MIME type in options",
      "Generate object URLs for download/preview",
      "Revoke URLs to free memory",
    ],
    {
      whatIs: `\`\`\`javascript
const blob = new Blob(['Hello, ', 'world!'], { type: 'text/plain' });
console.log(blob.size);  // bytes
console.log(blob.type);  // 'text/plain'

const jsonBlob = new Blob(
  [JSON.stringify({ ok: true })],
  { type: 'application/json' }
);

// Preview in browser
const url = URL.createObjectURL(blob);
img.src = url;           // if image blob
a.href = url;              // download link
a.download = 'notes.txt';

// Cleanup — important!
URL.revokeObjectURL(url);
\`\`\`

**Blob is immutable** — create new Blob to change content.

\`\`\`javascript
const part1 = new Blob(['abc']);
const part2 = new Blob(['def']);
const combined = new Blob([part1, part2]);
\`\`\``,
      whyUse: "Client-generated PDFs, image thumbnails, download export, upload without real file picker.",
      whenToUse: "**createObjectURL** for img/video src. **FormData.append** with Blob for upload. **slice()** for chunks.",
      steps: [
        { title: "Create text blob", body: "Log size and type." },
        { title: "Object URL", body: "Download link with createObjectURL." },
        { title: "revokeObjectURL", body: "Revoke after load — prevent memory leak." },
        { title: "Image blob", body: "Canvas toBlob — preview with object URL." },
        { title: "fetch blob", body: "await res.blob() — binary response." },
      ],
      example: `\`\`\`javascript
function downloadText(filename, text) {
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
\`\`\``,
      realWorld: "Figma export. Screenshot download. Client-side CSV export. Zoom video blobs.",
      commonMistakes: `1. **Never revokeObjectURL** — memory leak in long SPAs
2. **Wrong MIME type** — browser mishandles file
3. **Huge blob in memory** — use streams for large files
4. **Mutating blob** — impossible; create new one`,
      tryIt: `Create text Blob, object URL, click download. Revoke URL. canvas.toBlob for image preview.`,
      quiz: quiz5([
        q("URL.createObjectURL(blob) gives…", ["Temporary URL for blob data", "Permanent CDN URL", "CSS class", "HTTP header"], 0),
        q("revokeObjectURL is needed to…", ["Free memory", "Delete DOM", "Parse JSON", "Submit form"], 0),
        q("Blob type option sets…", ["MIME type", "CSS color", "Tab title", "Git branch"], 0),
      ]),
    }
  ),

  "file-filereader": deep(
    32,
    "File extends Blob with name and metadata — FileReader reads file contents as text, data URL, or ArrayBuffer from input[type=file] or drag-and-drop.",
    [
      "Get File objects from input.files or dataTransfer",
      "Read text with readAsText",
      "Read binary with readAsArrayBuffer",
      "Show image preview with readAsDataURL",
    ],
    {
      whatIs: `### File from input

\`\`\`html
<input type="file" id="pick" accept="image/*">
\`\`\`

\`\`\`javascript
pick.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  console.log(file.name, file.size, file.type);
});

const reader = new FileReader();

reader.addEventListener('load', () => {
  console.log(reader.result); // depends on read method
});

reader.addEventListener('error', () => {
  console.error(reader.error);
});

reader.readAsText(file);           // string
reader.readAsDataURL(file);        // base64 data: URL — image preview
reader.readAsArrayBuffer(file);    // ArrayBuffer — binary parse
\`\`\`

**Modern alternative:** \`await file.text()\`, \`await file.arrayBuffer()\` — Promise-based, simpler.

\`\`\`javascript
const text = await file.text();
const buffer = await file.arrayBuffer();
\`\`\``,
      whyUse: "Avatar upload preview, CSV import, local image editing before upload, client-side validation.",
      whenToUse: "**readAsDataURL** image preview. **readAsText** config/CSV. **arrayBuffer/text()** for crypto or parsing.",
      steps: [
        { title: "input change", body: "Log file name, size, type from files[0]." },
        { title: "readAsText", body: "Display .txt contents in pre." },
        { title: "readAsDataURL", body: "Set img.src for image preview." },
        { title: "file.text()", body: "Modern async read — compare to FileReader." },
        { title: "Validate size", body: "Reject file.size > 5MB before read." },
      ],
      example: `\`\`\`javascript
input.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  if (file.size > 5 * 1024 * 1024) {
    alert('Max 5MB');
    return;
  }
  const dataUrl = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  preview.src = dataUrl;
});
\`\`\``,
      realWorld: "Profile photo upload. Gmail attachments preview. Excel CSV import in browser. Instagram filter before upload.",
      commonMistakes: `1. **Reading before file selected** — files[0] undefined
2. **Huge file readAsDataURL** — doubles size in memory; use object URL
3. **No size/type validation** — server must validate too
4. **Sync expecting reader.result** — async; wait for load event`,
      tryIt: `File input: preview image with readAsDataURL. Text file: show content with file.text(). Reject >1MB.`,
      quiz: quiz5([
        q("File object adds to Blob…", ["name and lastModified", "CSS classes", "DOM parent", "HTTP status"], 0),
        q("readAsDataURL result is…", ["Base64 data URL string", "ArrayBuffer always", "JSON", "undefined"], 0),
        q("Modern Promise read for text…", ["file.text()", "file.json()", "file.css()", "file.dom()"], 0),
      ]),
    }
  ),
};
