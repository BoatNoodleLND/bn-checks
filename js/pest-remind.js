// Pest treatment reminder: a pop-up on the Home page for the outlet on this phone.
// Shows 3 days before, on the day, and after the visit until the outlet confirms it was done (Pest schedule tab).
(function () {
  const ls = k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : ""; } catch (e) { return ""; } };
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const nice = s => { const d = new Date(s + "T00:00:00"); return `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; };
  const ampm = t => { if (!t) return ""; let [h, m] = t.split(":").map(Number); const p = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return `${h}:${pad(m || 0)} ${p}`; };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  async function run() {
    const S = window.BN_STORE; if (!S) return;
    const outlet = ls("bn-qa-outlet") || ls("bn-outlet") || ls("bn-pw-outlet"); if (!outlet) return;
    const now = new Date(), t = ymd(now);
    const keys = [ymd(new Date(now.getFullYear(), now.getMonth() - 1, 1)), ymd(new Date(now.getFullYear(), now.getMonth(), 1)), ymd(new Date(now.getFullYear(), now.getMonth() + 1, 1))].map(x => x.slice(0, 7));
    let rows = [];
    for (const k of keys) { try { const r = await S.collection("pestsched").doc(k).get(); if (r.exists && r.data().rows) rows = rows.concat(r.data().rows.filter(x => x.outlet === outlet)); } catch (e) { } }
    if (!rows.length) return;
    const before = (window.BN_QA && window.BN_QA.REMIND_BEFORE) || 3;
    const diff = d => Math.round((new Date(d + "T00:00:00") - new Date(t + "T00:00:00")) / 864e5);
    let msg = "", lvl = "";
    const soon = rows.filter(r => diff(r.date) >= 0 && diff(r.date) <= before).sort((a, b) => a.date.localeCompare(b.date))[0];
    const past = rows.filter(r => diff(r.date) < 0 && diff(r.date) >= -14).sort((a, b) => b.date.localeCompare(a.date))[0];
    if (past) { try { const v = await S.collection("pestvisit").doc(outlet + "_" + past.date).get(); if (!v.exists) { msg = `<b>Was the pest treatment on ${esc(nice(past.date))} done?</b><br>Please confirm in the Pest schedule: yes (report signed) or no (Rentokil did not come).`; lvl = "ask"; } } catch (e) { } }
    if (soon) { const d = diff(soon.date); msg = (d === 0 ? `<b>Pest treatment TONIGHT, ${esc(ampm(soon.time))}</b>` : `<b>Pest treatment in ${d} day${d > 1 ? "s" : ""}: ${esc(nice(soon.date))}, ${esc(ampm(soon.time))}</b>`) + `<br>Rentokil${soon.sup ? " · supervisor " + esc(soon.sup) : ""}${soon.phone && /\d/.test(soon.phone) ? " · " + esc(soon.phone) : ""}.<br>Before they come: cover or keep all food, clear the floor and shelves, a manager stays to open and sign the service report.`; lvl = d === 0 ? "now" : "soon";
      try { const pr = await S.collection("permit").doc(outlet + "_" + soon.date).get(); const st = pr.exists ? pr.data().status : ""; msg += st === "Approved" ? `<br>✅ Mall permit approved.` : `<br><b style="color:#B3261E">📄 Mall permit: ${st === "Applied" ? "applied, waiting for approval. Upload it when approved." : "not applied yet. Apply with the mall today."}</b>`; } catch (e) { } }
    if (!msg) return;
    const hideKey = "bn-pest-pop-" + t + "-" + lvl;
    if (ls(hideKey)) return;
    const w = document.createElement("div");
    w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", "Pest treatment reminder");
    w.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px";
    w.innerHTML = `<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:20px;font:15px/1.5 Inter,Arial,sans-serif;color:#1F2A24;border-top:6px solid ${lvl === "now" ? "#B3261E" : "#F5B82E"}">
      <div style="font:700 18px Poppins,Arial,sans-serif;color:#0F5C3A;margin-bottom:8px">🪳 ${esc(outlet)} · pest treatment</div><p style="margin:0 0 14px">${msg}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><a href="qa-report.html?tab=sched" data-open style="flex:1;text-align:center;background:#0F5C3A;color:#fff;border-radius:999px;padding:10px 14px;font-weight:600;text-decoration:none">Open pest schedule</a>
      <button type="button" data-ok style="flex:1;border:1.5px solid #0F5C3A;background:#fff;color:#0F5C3A;border-radius:999px;padding:10px 14px;font-weight:600;cursor:pointer">OK, got it</button></div>
      <label style="display:flex;gap:6px;align-items:center;margin-top:10px;font-size:13px;color:#5A6B62"><input type="checkbox" data-hide style="width:auto;min-height:0"> Don't show again today</label></div>`;
    document.body.appendChild(w);
    const close = () => { if (w.querySelector("[data-hide]").checked) { try { localStorage.setItem(hideKey, "1"); } catch (e) { } } w.remove(); };
    w.querySelector("[data-ok]").onclick = close;
    w.querySelector("[data-open]").onclick = e => { if (typeof window.go === "function" && window.PAGES && window.PAGES.ps) { e.preventDefault(); close(); window.go("ps"); } else close(); };
    w.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    w.querySelector("[data-ok]").focus();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(run, 800)); else setTimeout(run, 800);
})();
