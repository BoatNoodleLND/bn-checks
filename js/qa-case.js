// Report an issue: the 10 steps of a case, and read / unread for the Inbox. Used by qa-report.html and the menu badge in index.html.
// A case keeps its messages in c.hist = [{at, who: "outlet" | "admin", by, step, text}].
// c.readO / c.readA = when the outlet / Admin last opened the case. Unread = messages from the other side after that time.
(function () {
  const STEP = ["", "Reported", "Accepted", "Sent to supplier / contractor", "Visit date confirmed", "Permit in progress",
    "Permit approved", "Ready for visit", "Work done", "Outlet confirms fixed", "Closed"];
  // Old cases (before the steps) only have status Open / Sent / Closed.
  const stepOf = c => c.step || (c.status === "Closed" ? 10 : c.status === "Sent" ? (c.visitDate ? 4 : 3) : 1);
  const legacy = s => s >= 10 ? "Closed" : s >= 3 ? "Sent" : "Open";
  // The outlet acts after step 4 (apply permit), 5 (upload permit) and 8 (check the work). Admin acts after all other steps.
  const turn = c => { const s = stepOf(c); return s >= 10 ? "none" : [4, 5, 8].includes(s) ? "outlet" : "admin"; };
  const hist = c => Array.isArray(c.hist) && c.hist.length ? c.hist
    : [{ at: c.savedAt || (c.date + "T" + (c.time || "00:00")), who: "outlet", by: c.by || "", step: 1, text: "Reported" }];
  const unreadFor = (c, who) => { const r = who === "outlet" ? c.readO : c.readA, other = who === "outlet" ? "admin" : "outlet";
    return hist(c).filter(h => h.who === other && (!r || h.at > r)).length; };
  const outlet = () => { try { const v = localStorage.getItem("bn-qa-outlet"); return v ? JSON.parse(v) : ""; } catch (e) { return ""; } };
  // Unread messages for this device: Admin = all outlets; an outlet = only the outlet it picked (none picked = 0).
  async function unreadCount() {
    const adm = window.BN_IS_ADMIN && window.BN_IS_ADMIN(), o = outlet();
    if (!adm && !o) return 0;
    const r = await window.BN_STORE.collection("qacase").get();
    let n = r.docs.map(d => d.data()).filter(c => c && c.outlet && (adm || c.outlet === o))
      .reduce((n, c) => n + unreadFor(c, adm ? "admin" : "outlet"), 0);
    // messages from HQ (e.g. weekly schedule follow-up) that the outlet has not opened yet
    if (!adm) { try { n += (await window.BN_STORE.collection("notice").get()).docs.map(d => d.data()).filter(x => x && x.outlet === o && !x.readAt).length; } catch (e) { } }
    return n;
  }
  window.BN_CASE = { STEP, stepOf, legacy, turn, hist, unreadFor, outlet, unreadCount };
})();
