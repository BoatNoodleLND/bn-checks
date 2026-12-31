// Admin section (Peak check, Monthly, Results). There is no login on this site, so this only HIDES them:
// the owner types the passcode once on each device (Admin > passcode screen), and the device remembers it.
// "Lock admin" in the menu hides them again on that device. Only the SHA-256 of the passcode is kept here.
// The old private link (index.html?admin=<code>) also still works, and index.html?admin=off locks.
(function () {
  const H = "cbfad02f9ed2a8d1e08d8f74f5303e9eb93637d47f82ab6f1c15871cf8dd0481", K = "bn-admin";
  const ls = { get: () => { try { return localStorage.getItem(K) } catch (e) { return null } }, set: v => { try { v == null ? localStorage.removeItem(K) : localStorage.setItem(K, v) } catch (e) {} } };
  const sha = async s => { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join(""); };
  const q = new URLSearchParams(location.search).get("admin");
  window.BN_ADMIN_PAGES = ["tp", "ns", "aroi", "aroirev", "reports", "hq"];
  window.BN_IS_ADMIN = () => ls.get() === H;
  // Try a passcode: true if right (the device is then unlocked).
  window.BN_ADMIN_UNLOCK = async code => { if (!crypto.subtle) return false; const ok = (await sha(String(code || "").trim())) === H; if (ok) ls.set(H); return ok; };
  window.BN_ADMIN_LOCK = () => ls.set(null);
  window.BN_ADMIN_READY = (async () => {
    if (q === "off") ls.set(null);
    else if (q) await window.BN_ADMIN_UNLOCK(q);
    if (q) { const u = new URL(location.href); u.searchParams.delete("admin"); history.replaceState(null, "", u.pathname + u.search + u.hash); }
    return window.BN_IS_ADMIN();
  })();
  // On an admin page opened by someone else: go to the passcode screen (or Home if opened alone).
  window.BN_ADMIN_GUARD = () => { if (!window.BN_IS_ADMIN()) document.documentElement.style.visibility = "hidden"; return window.BN_ADMIN_READY.then(ok => {
    if (ok) { document.documentElement.style.visibility = ""; return; }
    try { if (window.top !== window && typeof window.top.go === "function") { window.top.go("admin"); return; } } catch (e) {}
    location.replace("index.html#admin");
  }); };
})();
