// Boat Noodle Checks · save layer (shared OneDrive folder, like BSD Board)
// Open the pages in Chrome or Edge from the synced OneDrive folder, click "Connect shared folder"
// and choose the "data" folder. Every record is saved as its own small file:
//   data/<kind>/<outlet_date>.json   (kind = checks, foodsafety, cleaning, pestprep, aroiwalk)
//   data/photos/<id>.jpg
// OneDrive then syncs the files to everyone. No server, no login.
// Before the folder is connected, results are kept in this browser and written to the folder later.
(function () {
  // ---- Online: opened from the Claude artifact link. Save to the artifact's shared online store. ----
  const REAL = window.claude && typeof window.claude.use === "function" ? window.claude : null;
  if (REAL) {
    document.documentElement.classList.add("bn-online");
    const dbP = REAL.use("db").catch(() => null);
    const sid = id => String(id).replace(/[^A-Za-z0-9_.~:@+-]/g, "-").replace(/^\.+$/, "_");
    const snapOf = s => { const docs = s.docs.map(d => ({ id: d.id, data: () => d.data() })); return { docs, size: docs.length, empty: !docs.length }; };
    const NOSIGN = "Please sign in to Claude to save (or ask Wan for edit access).";
    let ok = null;
    const S = {
      get connected() { return ok !== false; }, online: true, get state() { return ok === false ? "signed-out" : "online"; },
      pending() { return 0; }, connect() { }, async flush() { return 0; }, onChange() { return () => { }; },
      collection(col) {
        const c = {
          orderBy() { return c; }, where() { return c; }, limit() { return c; },
          doc(id) {
            return {
              async set(data) { const db = await dbP; if (!db) throw new Error(NOSIGN); await db.collection(col).doc(sid(id)).set(JSON.parse(JSON.stringify(data))); },
              async update(data) { const old = (await this.get()).data() || {}; return this.set(Object.assign({}, old, data)); },
              async get() { const db = await dbP; if (!db) return { id, exists: false, data: () => undefined }; const s = await db.collection(col).doc(sid(id)).get(); return { id: s.id, exists: s.exists, data: () => s.data() }; }
            };
          },
          async get() { const db = await dbP; if (!db) return { docs: [], size: 0, empty: true }; return snapOf(await db.collection(col).get()); },
          onSnapshot(cb, err) {
            let stop = false, un = null;
            dbP.then(db => { if (stop) return; if (!db) { cb({ docs: [], size: 0, empty: true }); return; } un = db.collection(col).onSnapshot(s => cb(snapOf(s)), e => err && err(e)); });
            return () => { stop = true; if (un) un(); };
          }
        };
        return c;
      }
    };
    function chips() {
      document.querySelectorAll(".bn-chip").forEach(el => {
        el.innerHTML = ""; const b = document.createElement("span"); b.className = "bn-chip-btn " + (ok ? "ready" : ok === false ? "needs-click" : "");
        b.textContent = ok ? "🟢 Online: results go to the shared record" : ok === false ? "🟡 Sign in to Claude to save results" : "Connecting…";
        el.appendChild(b);
      });
    }
    const css = document.createElement("style");
    css.textContent = ".bn-chip{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.bn-chip-btn{font:600 13px Inter,Arial,sans-serif;border-radius:999px;padding:7px 12px;border:1.5px solid #D9E6DD;background:#fff;color:#1F2A24;min-height:36px;display:inline-flex;align-items:center}.bn-chip-btn.ready{background:#D8F0DF;border-color:#1E7A4F}.bn-chip-btn.needs-click{background:#FFF6DE;border-color:#F5B82E}"
      + "html.bn-online a[href*='.pdf'],html.bn-online #go-lib,html.bn-online .tile-manual{display:none!important}";
    document.head.appendChild(css);
    document.addEventListener("DOMContentLoaded", chips);
    dbP.then(db => { ok = !!db; chips(); });
    window.BN_STORE = S;
    return;
  }
  const API =((window.BN_CONFIG || {}).API_URL || "").trim(); // phones: web service link (see README)
  async function post(body) { const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }); const j = await r.json(); if (!j.ok) throw new Error(j.error || "save failed"); return j; }
  async function getJSON(p) { const r = await fetch(API + "?" + new URLSearchParams(p).toString()); const j = await r.json(); if (!j.ok) throw new Error(j.error || "load failed"); return j; }
  const QKEY = "bn-queue", LKEY = "bn-local";
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  const safe = id => String(id).replace(/[^\w.-]/g, "_");
  // ---- remember the folder between visits (IndexedDB keeps the folder handle) ----
  function idb() { return new Promise((ok, no) => { const r = indexedDB.open("bn-checks", 1); r.onupgradeneeded = () => r.result.createObjectStore("h"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
  async function idbGet(k) { const d = await idb(); return new Promise(ok => { const t = d.transaction("h").objectStore("h").get(k); t.onsuccess = () => ok(t.result); t.onerror = () => ok(undefined); }); }
  async function idbSet(k, v) { const d = await idb(); return new Promise(ok => { const t = d.transaction("h", "readwrite").objectStore("h").put(v, k); t.onsuccess = () => ok(); t.onerror = () => ok(); }); }

  let dir = null, state = "none"; // none | needs-click | ready | unsupported
  const listeners = new Set();
  const emit = () => listeners.forEach(f => { try { f(); } catch (e) { } });
  const supported = "showDirectoryPicker" in window;

  async function restore() {
    if (!supported) { state = "unsupported"; emit(); return; }
    try { const h = await idbGet("dir"); if (!h) { state = "none"; emit(); return; }
      dir = h; const p = await h.queryPermission({ mode: "readwrite" });
      state = p === "granted" ? "ready" : "needs-click"; emit(); if (state === "ready") await flush();
    } catch (e) { state = "none"; emit(); }
  }
  async function connect() {
    if (!supported) { alertMsg("Please open this page in Chrome or Edge on a computer."); return; }
    try {
      if (dir && state === "needs-click") { const p = await dir.requestPermission({ mode: "readwrite" }); if (p === "granted") { state = "ready"; emit(); await flush(); return; } }
      const h = await window.showDirectoryPicker({ id: "bn-data", mode: "readwrite" });
      dir = h; await idbSet("dir", h); state = "ready"; emit(); await flush();
    } catch (e) { /* user cancelled */ }
  }
  function alertMsg(t) { const el = document.querySelector(".bn-chip-msg"); if (el) el.textContent = t; }

  // ---- files ----
  async function sub(col, create) { return dir.getDirectoryHandle(col, { create }); }
  async function writeFile(col, name, content) {
    const d = await sub(col, true); const f = await d.getFileHandle(name, { create: true });
    const w = await f.createWritable(); await w.write(content); await w.close();
  }
  async function readText(col, name) { try { const d = await sub(col, false); const f = await (await d.getFileHandle(name)).getFile(); return await f.text(); } catch (e) { return null; } }
  async function listCol(col) {
    const out = []; let d; try { d = await sub(col, false); } catch (e) { return out; }
    for await (const [name, h] of d.entries()) {
      if (h.kind !== "file" || !name.endsWith(".json")) continue;
      try { const t = await (await h.getFile()).text(); const j = JSON.parse(t); out.push({ id: j._id || name.slice(0, -5), data: j }); } catch (e) { }
    }
    return out;
  }
  function dataUrlToBlob(u) { const m = u.match(/^data:([^;]+);base64,(.+)$/); const b = atob(m[2]); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Blob([a], { type: m[1] }); }
  function blobToDataUrl(b) { return new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }

  async function writeRec(col, id, data) {
    if (col === "photos") {
      if (!data || typeof data.img !== "string") return;
      await writeFile("photos", safe(id) + ".jpg", dataUrlToBlob(data.img)); return;
    }
    const rec = Object.assign({}, data, { _id: String(id), _saved: new Date().toISOString() });
    await writeFile(col, safe(id) + ".json", JSON.stringify(rec, null, 1));
  }
  // ---- browser copy and waiting list ----
  function localPut(col, id, data) { if (col === "photos") return; const all = ls.get(LKEY, {}); (all[col] = all[col] || {})[id] = data; ls.set(LKEY, all); }
  function localGet(col, id) { return (ls.get(LKEY, {})[col] || {})[id]; }
  function localList(col) { return Object.entries(ls.get(LKEY, {})[col] || {}).map(([id, data]) => ({ id, data })); }
  function queue(col, id) { const q = ls.get(QKEY, []); if (!q.some(x => x.col === col && x.id === id)) q.push({ col, id }); ls.set(QKEY, q); }
  async function flush() {
    if (state !== "ready" && !API) return 0; const q = ls.get(QKEY, []); const left = [];
    for (const x of q) { const d = localGet(x.col, x.id); if (!d) continue; try { if (state === "ready") await writeRec(x.col, x.id, d); else await post({ action: "set", col: x.col, id: x.id, data: d }); } catch (e) { left.push(x); } }
    ls.set(QKEY, left); emit(); return q.length - left.length;
  }

  const STORE = {
    get connected() { return state === "ready" || !!API; },
    get online() { return !!API; },
    get state() { return state; },
    pending() { return ls.get(QKEY, []).length; },
    connect, flush, onChange(f) { listeners.add(f); return () => listeners.delete(f); },
    collection(col) {
      const c = {
        orderBy() { return c; }, where() { return c; }, limit() { return c; },
        doc(id) {
          return {
            async set(data) {
              data = JSON.parse(JSON.stringify(data)); localPut(col, id, data);
              if (state === "ready") { try { await writeRec(col, id, data); return; } catch (e) { if (col === "photos") throw e; } }
              else if (API) { try { await post({ action: "set", col, id, data }); return; } catch (e) { if (col === "photos") throw e; } }
              if (col === "photos") throw new Error("No connection: photo not saved");
              queue(col, id); emit();
            },
            async update(data) { const old = (await this.get()).data() || {}; return this.set(Object.assign(old, data)); },
            async get() {
              let d;
              if (state === "ready") {
                if (col === "photos") { try { const s = await sub("photos", false); const f = await (await s.getFileHandle(safe(id) + ".jpg")).getFile(); d = { img: await blobToDataUrl(f) }; } catch (e) { } }
                else { const t = await readText(col, safe(id) + ".json"); if (t) try { d = JSON.parse(t); } catch (e) { } }
              }
              if (!d && API) { try { d = (await getJSON({ action: "get", col, id })).data || undefined; } catch (e) { } }
              if (!d) d = localGet(col, id);
              return { id, exists: !!d, data: () => d || undefined };
            }
          };
        },
        async get() { return snap(await listAll(col)); },
        onSnapshot(cb, err) {
          let stop = false;
          const run = async () => { if (stop) return; try { cb(snap(await listAll(col))); } catch (e) { err && err({ code: "load_failed", message: String(e) }); } };
          run(); const t = setInterval(run, 60000); const off = STORE.onChange(run);
          return () => { stop = true; clearInterval(t); off(); };
        }
      };
      return c;
    }
  };
  async function listAll(col) {
    const loc = localList(col);
    let rem = [];
    if (state === "ready") rem = await listCol(col);
    if (API) { try { const seen = new Set(rem.map(x => x.id)); ((await getJSON({ action: "list", col })).docs || []).forEach(x => { if (!seen.has(x.id)) rem.push(x); }); } catch (e) { } }
    if (state !== "ready" && !API) return loc;
    const ids = new Set(rem.map(x => x.id));
    const waiting = new Set(ls.get(QKEY, []).filter(x => x.col === col).map(x => x.id));
    return rem.concat(loc.filter(x => !ids.has(x.id) && waiting.has(x.id)));
  }
  function snap(rows) { return { docs: rows.map(r => ({ id: r.id, data: () => r.data })), size: rows.length, empty: !rows.length }; }

  // ---- the small status chip with the Connect button (put <div class="bn-chip"></div> on a page) ----
  function drawChips() {
    document.querySelectorAll(".bn-chip").forEach(el => {
      const p = STORE.pending();
      const txt = (state !== "ready" && API) ? "🟢 Online: results go to the shared record" + (p ? ` · sending ${p}…` : "")
        : state === "ready" ? "🟢 Shared folder connected" + (p ? ` · sending ${p}…` : "")
        : state === "needs-click" ? "🟡 Click to reconnect the shared folder"
        : state === "unsupported" ? "⚪ Not connected: results stay on this phone" + (p ? ` (${p} waiting)` : "")
        : "⚪ Not connected: results stay in this browser" + (p ? ` (${p} waiting)` : "");
      el.innerHTML = "";
      const b = document.createElement("button"); b.type = "button"; b.className = "bn-chip-btn " + state; b.textContent = txt;
      if (state === "none" || state === "needs-click") { b.onclick = connect; }
      el.appendChild(b);
      if (state === "none" && supported) { const t = document.createElement("button"); t.type = "button"; t.className = "bn-chip-btn go"; t.textContent = API ? "PC: connect OneDrive folder" : "Connect shared folder"; t.onclick = connect; el.appendChild(t); }
      const m = document.createElement("span"); m.className = "bn-chip-msg"; el.appendChild(m);
    });
  }
  const css = document.createElement("style");
  css.textContent = ".bn-chip{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.bn-chip-btn{font:600 13px Inter,Arial,sans-serif;border-radius:999px;padding:7px 12px;border:1.5px solid #D9E6DD;background:#fff;color:#1F2A24;cursor:pointer;min-height:36px}.bn-chip-btn.ready{background:#D8F0DF;border-color:#1E7A4F;cursor:default}.bn-chip-btn.needs-click{background:#FFF6DE;border-color:#F5B82E}.bn-chip-btn.go{background:#0F5C3A;color:#fff;border-color:#0F5C3A}.bn-chip-msg{font-size:13px;color:#5A6B62}";
  document.head.appendChild(css);
  listeners.add(drawChips);
  document.addEventListener("DOMContentLoaded", () => { drawChips(); });
  window.BN_STORE = STORE;
  // Make the Daily Check app (first built as a Claude artifact) run here without sign-in.
  window.claude = { use: async (name) => name === "db" ? STORE : name === "user" ? { isOwner: async () => true, canEdit: async () => true } : null };
  window.addEventListener("online", () => flush());
  restore();
})();
