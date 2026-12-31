// Owner-only pages (Peak check, Monthly, Results). There is no login on this site, so this only HIDES them:
// the owner opens the private unlock link once on each device (index.html?admin=<code>), and the device remembers it.
// index.html?admin=off hides them again on that device. Only the SHA-256 of the code is kept here.
(function () {
  const H = "7a7bc431478f207b4dccb23dc8183fe2ac4b0164412b2895f8117747d2dbf08c", K = "bn-admin";
  const ls = { get: () => { try { return localStorage.getItem(K) } catch (e) { return null } }, set: v => { try { v == null ? localStorage.removeItem(K) : localStorage.setItem(K, v) } catch (e) {} } };
  const q = new URLSearchParams(location.search).get("admin");
  window.BN_ADMIN_PAGES = ["tp", "ns", "aroi", "aroirev", "reports", "hq"];
  window.BN_IS_ADMIN = () => ls.get() === H;
  window.BN_ADMIN_READY = (async () => {
    if (q === "off") ls.set(null);
    else if (q && crypto.subtle) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(q));
      const h = Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, "0")).join("");
      if (h === H) ls.set(h);
    }
    if (q) { const u = new URL(location.href); u.searchParams.delete("admin"); history.replaceState(null, "", u.pathname + u.search + u.hash); }
    return window.BN_IS_ADMIN();
  })();
  // On an owner-only page opened by someone else: go back to Home.
  window.BN_ADMIN_GUARD = () => { if (!window.BN_IS_ADMIN()) document.documentElement.style.visibility = "hidden"; return window.BN_ADMIN_READY.then(ok => {
    if (ok) { document.documentElement.style.visibility = ""; return; }
    try { if (window.top !== window && typeof window.top.go === "function") { window.top.go("home"); return; } } catch (e) {}
    location.replace("index.html");
  }); };
})();
