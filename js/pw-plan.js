// Pest Walk plan: each outlet sets its risk level and Pest Walk days at the start of every month.
// Saved in the shared record, collection "pwplan", one record per outlet per month (id = outlet_YYYY-MM).
// A record keeps every change in "versions" ([{from, risk, days, by, at}]), so an edit in the middle of
// the month only changes the days from that date. Days are JS weekdays: 0 = Sunday ... 6 = Saturday.
(function () {
  const C = window.BN_CONFIG || {};
  // Minimum Pest Walk days a week for each risk level (proposal, change here).
  const RISK = C.PEST_WALK_RISK || { High: 7, Medium: 5, Low: 3 };
  const DAYS = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];
  const norm = s => String(s || "").toLowerCase().replace(/^bn\s+|^boat noodle\s+/, "").replace(/[^a-z0-9]/g, "");
  const DAILY = (C.PEST_WALK_DAILY || ["TRX"]).map(norm), ALL_FROM = C.PEST_WALK_DAILY_ALL_FROM || "9999";
  const id = (outlet, month) => norm(outlet) + "_" + month;
  const dow = day => new Date(day + "T00:00:00").getDay();
  const pad = n => String(n).padStart(2, "0");
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  // The plan version in force on a day (or null when the outlet has not set a plan for that month).
  function version(plans, outlet, day) {
    const n = norm(outlet), m = String(day).slice(0, 7);
    const p = (plans || []).find(x => x && norm(x.outlet) === n && x.month === m);
    if (!p || !(p.versions || []).length) return null;
    const v = p.versions.filter(x => x.from <= day).sort((a, b) => a.from.localeCompare(b.from)).pop();
    return v || p.versions.slice().sort((a, b) => a.from.localeCompare(b.from))[0];
  }
  // Is a Pest Walk due on this day? No plan yet: every day (from ALL_FROM, or the trial outlets), else weekly.
  function due(plans, outlet, day) {
    const v = version(plans, outlet, day);
    if (v) return { due: v.days.includes(dow(day)), plan: v, set: true };
    const daily = DAILY.includes(norm(outlet)) || day >= ALL_FROM;
    return { due: daily, plan: null, set: false, weekly: !daily };
  }
  const daysText = days => days.length === 7 ? "every day" : DAYS.filter(([d]) => days.includes(d)).map(x => x[1]).join(", ");
  const text = v => v ? `${v.risk} risk · ${daysText(v.days)}` : "";
  window.BN_PW = { RISK, DAYS, norm, id, dow, due, version, daysText, text, today, ALL_FROM };
})();
