// Prep by ingredient, bowls and plates, cutlery. Amounts for 1 serving come from the product SOPs / quick guides (v1.0-v2.0, 10 Nov 2026 and later).
// Used by scorecard.html and by the PDF builder (same file), so the numbers are the same. Change a recipe here only.
(function () {
  const RICE = ["BN03", "BN05", "BN07", "BN09"], SPR = ["BN04", "BN06", "BN08", "BN10"], SIG = RICE.concat(SPR);
  const BEEF = ["BN03", "BN04", "BN07", "BN08"], CHIC = ["BN05", "BN06", "BN09", "BN10"], PAT = ["BN03", "BN04", "BN05", "BN06"], AYU = ["BN07", "BN08", "BN09", "BN10"];
  const KS = ["BN93", "BN94", "BN100"], KD = ["BN95", "BN96", "BN101"], KSO = KS.concat(KD), TY = ["BN103", "BN104", "BN105"];
  const BIG = KSO.concat(TY, ["BN102", "BN106", "BN107", "CB01", "CB02", "CB03", "CB04", "CB05", "CB06"]), TOP5 = ["AT01", "AT02", "AT03", "AT04", "AT05", "AT06"];
  const all = (c, q) => Object.fromEntries(c.map(x => [x, q])), mix = (...a) => Object.assign({}, ...a);
  // packs (Wan, 17 Dec 2026): weight in the list that 1 pack gives. Springy 700 g -> 1,400 g cooked, egg noodle 180 g -> 360 g cooked
  const PACK = { rn: 1000, sn: 1400, bf: 1000, ck: 500, en: 360, cm: 2000, hm: 50, bs: 1000 };   // meatball: 10 g each, 500 g = 50 pieces
  // [id, station, group, name, unit, {item code: amount for 1 serving}, note]
  const ING = [
    ["rn", "Noodle", "Signature bowls", "Rice noodle", "g", mix(all(RICE, 20), { BN102: 80 }), "20 g a bowl, Namsai 80 g · pack 1 kg"], ["sn", "Noodle", "Signature bowls", "Springy noodle", "g", all(SPR, 20), "20 g a bowl · pack 700 g = 1.4 kg cooked"],
    ["kk", "Noodle", "Signature bowls", "Kangkung, chopped", "g", all(SIG, 10), "10 g a bowl"], ["bs", "Noodle", "Signature bowls", "Bean sprouts", "g", mix(all(SIG, 3), { BN102: 40 }), "3 g, in the ready bowl · Namsai 40 g · pack 1 kg"],
    ["hm", "Noodle", "Signature bowls", "Homemade chicken meatball", "pc", all(SIG, 1), "1 a bowl (10 g), beef and chicken · pack 500 g = 50 pieces"],   // 17 Dec 2026: no more beef / chicken meatball (Wan)
    ["bf", "Noodle", "Signature bowls", "Beef slices, cooked", "g", all(BEEF, 10), "10 g · pack 1 kg · max 4 h outside"], ["ck", "Noodle", "Signature bowls", "Chicken slices, cooked", "g", all(CHIC, 10), "10 g · pack 500 g · max 4 h outside"],
    ["sp", "Noodle", "Signature bowls", "Pathumthani soup", "ml", mix(all(PAT, 60), { AT04: 60 }), "60 ml a bowl"], ["sa", "Noodle", "Signature bowls", "Ayutthaya soup", "ml", all(AYU, 60), "60 ml a bowl"],
    ["bl", "Noodle", "Signature bowls", "Basil leaves", "pc", all(SIG, 1), "1 leaf a bowl"], ["go", "Noodle", "Signature bowls", "Fried garlic with oil", "spoon", mix(all(SIG, 1), { AT04: 1, BN102: 1 }), "1 spoon 3 cm, in the ready bowl"],
    ["fs", "Noodle", "Toppings", "Fried chicken skin", "g", { AT01: 40 }, "40 g a bowl"], ["fe", "Noodle", "Toppings", "Fried enoki", "g", { AT02: 30 }, "30 g a bowl"], ["fw", "Noodle", "Toppings", "Fried wantan skin", "g", { AT03: 50 }, "50 g a bowl"],
    ["eg", "Noodle", "Toppings", "Boiled eggs", "pc", mix({ AT04: 1 }, all(KSO, .5)), "Khao Soi uses half"],
    ["en", "Noodle", "Khao Soi", "Egg noodle, blanched", "g", mix(all(KS, 120), all(KD, 150)), "soup 120 g, dry 150 g · pack 180 g = 360 g cooked"], ["kp", "Noodle", "Khao Soi", "Khao Soi soup", "ml", mix(all(KS, 240), all(KD, 60)), "soup 240 ml, dry 60 ml"],
    ["kb", "Noodle", "Khao Soi", "Beef to torch", "g", { BN94: 70, BN96: 70 }, "70 g a bowl"], ["kl", "Noodle", "Khao Soi", "Chicken leg to torch", "pc", { BN93: 1, BN95: 1 }, "1 a bowl"], ["kd", "Noodle", "Khao Soi", "Smoked duck, for bowls", "set", { BN100: 1, BN101: 1, BN105: 1 }, "grams to confirm"], ["fn", "Noodle", "Khao Soi", "Fried egg noodle", "pc", all(KSO, 1), "1 a bowl"],
    ["sh", "Noodle", "Khao Soi", "Shallot slices", "g", all(KSO, 14), "14 g a bowl"], ["pm", "Noodle", "Khao Soi", "Pickled mustard", "g", all(KSO, 25), "25 g a bowl"], ["cc", "Noodle", "Khao Soi", "Chinese celery", "g", all(KSO, 5), "5 g a bowl"],
    ["tn", "Noodle", "Tom Yum, Namsai, salads", "Cooked Pama noodle", "set", mix(all(TY, 1), { ES07: 1 }), "keep in chiller"], ["tp", "Noodle", "Tom Yum, Namsai, salads", "Prawns to torch", "pc", { BN103: 2, BN104: 1 }, "max 2 h outside"], ["ws", "Noodle", "Tom Yum, Namsai, salads", "Fried wantan skin, pieces", "pc", mix(all(TY, 2), { BN102: 2 }), "2 a bowl"],
    ["ls", "Noodle", "Tom Yum, Namsai, salads", "Lime slices", "pc", all(TY, 3), "3 a bowl"], ["nc", "Noodle", "Tom Yum, Namsai, salads", "Namsai set: chicken, corn, 2 radish", "set", { BN102: 1 }, "1 set a bowl"],
    ["gn", "Noodle", "Tom Yum, Namsai, salads", "Glass noodle", "g", { ES63: 100 }, "100 g a plate"], ["ys", "Noodle", "Tom Yum, Namsai, salads", "Salad set: sauce + vegetable pack", "set", { ES07: 1, ES63: 1, ES62: 1 }, "1 a plate"],
    ["cm", "Wok", "Krapow", "Chicken mince", "g", { DW08: 80 }, "80 g a plate · bowl 2 · pack 2 kg"], ["kbf", "Wok", "Krapow", "Beef short plate slices", "g", { DW13: 70 }, "70 g a plate · bowl 2"], ["kdk", "Wok", "Krapow", "Smoked duck cubes", "g", { DW26: 80 }, "80 g a plate · bowl 2"], ["kr", "Wok", "Krapow", "Cooked white rice", "g", { DW08: 120, DW13: 120, DW26: 120 }, "120 g a plate"], ["kb3", "Wok", "Krapow", "Krapow prep bowls 1 and 3", "set", { DW08: 1, DW13: 1, DW26: 1 }, "1 set a plate"], ["pn", "Wok", "Krapow", "Prik nam pla sauce", "set", { DW08: 1, DW13: 1, DW26: 1, DW02: 1 }, "1 KNT bowl a plate, with Kaw Pad"],
    ["le", "Wok", "Krapow", "Eggs for lava egg", "egg", { MDF53: 1 }, "1 egg each (to confirm) · cook at order"], ["se", "Wok", "Krapow", "Sunny-side eggs", "egg", { MDF52: 1, HA01: 1 }, "cook at order, with extra fried egg"],
    ["cr", "Wok", "Kaw Pad and Pad Thai", "Cold rice", "g", { DW02: 180 }, "180 g a plate"], ["ke", "Wok", "Kaw Pad and Pad Thai", "Eggs for Kaw Pad", "egg", { DW02: 2 }, "1 in rice, 1 fried"], ["cs", "Wok", "Kaw Pad and Pad Thai", "Fried crabstick", "g", { DW02: 30 }, "30 g a plate"],
    ["kw", "Wok", "Kaw Pad and Pad Thai", "Kaw Pad prep bowls", "set", { DW02: 1 }, "bowl 1 and 3"], ["pt", "Wok", "Kaw Pad and Pad Thai", "Pad Thai prep bowls (set of 4)", "set", { DW03: 1 }, "1 set a plate"], ["bn", "Wok", "Kaw Pad and Pad Thai", "Banana leaf", "pc", { DW02: 1, DW03: 1 }, "1 a plate"], ["gc", "Wok", "Kaw Pad and Pad Thai", "Green curry", "g", { ES60: 100 }, "100 g + 6 pieces bread"],
    ["al", "Side", "Fried sides", "Ayam Legend", "pc", { ES01: 1, DW07: 1 }, "max 4 h outside"], ["cw", "Side", "Fried sides", "Chicken wanton, frozen", "pc", { AT05: 5 }, "5 a bowl · do not thaw"], ["sr", "Side", "Fried sides", "Spring roll, frozen", "pc", { AT06: 3 }, "3 a bowl · do not thaw"], ["fc", "Side", "Fried sides", "Thai fried chicken", "set", { ES05: 1 }, ""],
    ["gl", "Side", "Fried sides", "Green coral lettuce", "g", { ES01: 10, ES05: 10, ES07: 10, ES63: 10 }, "10 g a plate, with salads"], ["sc", "Side", "Fried sides", "Dipping and chili sauce", "g", { AT05: 15, AT06: 15, ES05: 15 }, "15 g each"],
    ["f3", "Pantry", "Thai drinks", "Tea leaf Formula 3", "g", { GB01: 15, GB05: 11 }, "15 g a cup"], ["mt", "Pantry", "Thai drinks", "MT powder", "g", { GB01: 25 }, "25 g a cup"], ["gt", "Pantry", "Thai drinks", "Green tea leaf", "g", { GB02: 15 }, "15 g a cup"], ["gp", "Pantry", "Thai drinks", "GT powder", "g", { GB02: 25 }, "25 g a cup"],
    ["tr", "Pantry", "Thai drinks", "Taro powder", "g", { GB03: 20 }, "20 g a cup"], ["cd", "Pantry", "Thai drinks", "Condensed milk", "ml", { GB01: 45, GB02: 45, GB03: 60, GB30: 45 }, "45 to 60 ml a cup"], ["ic", "Pantry", "Thai drinks", "Baby ice", "g", mix(all(["GB01", "GB02", "GB03", "GB05", "GB30"], 360), { GB18: 210, GB26: 210 }), "other drinks: fill the glass"],
    ["pj", "Pantry", "Juice and soda", "Pandan juice", "ml", { GB13: 150, GB26: 150 }, "150 ml a mug"], ["lg", "Pantry", "Juice and soda", "Lemongrass juice", "ml", { GB18: 240 }, "240 ml a mug"], ["hl", "Pantry", "Juice and soda", "Honey mixture", "ml", { GB21: 60 }, "60 ml a glass"], ["bb", "Pantry", "Juice and soda", "Blue butterfly concentrate", "ml", { GB16: 30 }, "30 ml a mug"],
    ["br", "Pantry", "Desserts", "Sangkayaa bread", "pc", { FD01: 1 }, "1 a basket"], ["sk", "Pantry", "Desserts", "Sangkayaa sauce", "g", { FD01: 60 }, "60 g a cup"], ["st", "Pantry", "Desserts", "Sticky rice", "g", { FD08: 100 }, "100 g a plate"], ["mg", "Pantry", "Desserts", "Mango cubes", "g", { FD08: 130 }, "130 g a plate · max 4 h"], ["kt", "Pantry", "Desserts", "Kanom Tuay", "pc", { FD20: 3 }, "3 a portion"]
  ];
  const WARE = [
    ["w6", "Noodle", "Bowls", "6-inch noodle bowl", "pc", all(SIG, 1), "Pathumthani, Ayutthaya"], ["w8", "Noodle", "Bowls", "8-inch big bowl", "pc", all(BIG, 1), "Khao Soi, Tom Yum, Namsai"], ["w5", "Noodle", "Bowls", "5-inch topping bowl", "pc", all(TOP5, 1), "toppings, wanton, spring roll"], ["wr", "Noodle", "Bowls", "Salad plate", "pc", { ES07: 1, ES62: 1, ES63: 1 }, "Yum Mama, glass noodle, fruity"],
    ["wk", "Kitchen", "Plates", "Krapow plate", "pc", { DW08: 1, DW13: 1, DW26: 1 }, "Krapow"], ["wd", "Kitchen", "Plates", "Round plate", "pc", { DW02: 1, DW03: 1, FD08: 1 }, "Kaw Pad, Pad Thai, mango"], ["wo", "Kitchen", "Plates", "Oval plate", "pc", { ES01: 1, ES05: 1 }, "Ayam Legend, fried chicken"], ["wn", "Kitchen", "Plates", "KNT bowl", "pc", { DW08: 1, DW13: 1, DW26: 1, DW02: 1, ES05: 1, AT05: 1, AT06: 1, FD08: 1, FD20: 3 }, "1 a set: Krapow, Kaw Pad, fried chicken, wanton, spring roll, mango. Kanom Tuay 3"], ["wa", "Kitchen", "Plates", "Ramekin sauce bowl", "pc", { ES01: 1, DW07: 1, FD01: 1 }, "Ayam Legend, Sangkayaa"], ["wb", "Kitchen", "Plates", "Bamboo basket", "pc", { FD01: 1, ES60: 1 }, "Sangkayaa, green curry"],
    ["wt", "Pantry", "Glasses", "20 oz tumbler", "pc", all(["GB01", "GB02", "GB03", "GB05", "GB30"], 1), "Thai drinks"], ["wm", "Pantry", "Glasses", "Mug", "pc", all(["GB13", "GB16", "GB18", "GB26"], 1), "juice, blue butterfly"], ["wg", "Pantry", "Glasses", "Glass", "pc", all(["GB20", "GB21"], 1), "honey lemon, nam daeng"],
    ["fp", "Floor", "Cutlery", "Chopsticks, in sleeve", "pair", "cust", "1 pair a seat"], ["fz", "Floor", "Cutlery", "Soup spoon", "pc", "cust", "1 a seat, to confirm"], ["fv", "Floor", "Cutlery", "Serviette", "pc", "cust", "1 a seat, to confirm"], ["fr", "Floor", "Cutlery", "Spoon and fork for rice dishes", "set", { DW08: 1, DW13: 1, DW26: 1, DW02: 1, DW03: 1, DW07: 1 }, "to confirm, not in the SOP"],
    ["ft", "Floor", "Khao Soi tray", "Khao Soi tray, mat and card", "set", all(KSO, 1), "1 a bowl"]
  ];
  // share of the day's dine-in customers: [lunch 12-2 pm, dinner 6-9 pm]. TRX POS 17 Nov-16 Dec 2026: Mon-Thu, Friday, weekend
  const SHARE = [[.334, .312], [.333, .279], [.248, .255]];
  const up = (v, s) => Math.ceil(v / s - 1e-9) * s;
  function show(v, u) {
    if (!v) return "–";
    if (u === "g" || u === "ml") { const big = u === "g" ? "kg" : "L"; return v >= 1000 ? (up(v, 100) / 1000).toFixed(1).replace(/\.0$/, "") + " " + big : up(v, v < 100 ? 5 : 10) + " " + u; }
    return String(Math.ceil(v - 1e-9));
  }
  // items = the prep list [{id, s, nm, n: [lunch, dinner, all day]}], cust = customers for the day, dow = 0 Sunday … 6 Saturday
  function compute(list, items, cust, dow) {
    const k = SHARE[dow === 5 ? 1 : dow === 0 || dow === 6 ? 2 : 0], c = [cust * k[0], cust * k[1], cust], n = Object.fromEntries(items.map(x => [x.id, x.n]));
    return list.map(([id, s, g, nm, unit, use, note]) => {
      const q = use === "cust" ? c.map(v => Math.ceil(v)) : [0, 1, 2].map(i => Object.keys(use).reduce((a, x) => a + (n[x] ? n[x][i] : 0) * use[x], 0));
      const sets = use === "cust" || unit === "set" ? null : [0, 1, 2].map(i => Object.keys(use).reduce((a, x) => a + (n[x] && use[x] ? n[x][i] : 0), 0));   // servings that use it
      return { id, s, g, nm, unit, note, q, sets, t: q.map(v => show(v, unit)) };
    }).filter(x => x.q[2] > 0);
  }
  const ORDER = ["Noodle", "Wok", "Side", "Pantry"];         // items without a recipe are only on the "By menu" list
  const ingredients = (items, cust, dow) => { const o = compute(ING, items, cust, dow); return ORDER.flatMap(s => o.filter(x => x.s === s)); };
  // bowls, plates and cutlery are washed and used again: count the peak only (pk = lunch 12-2 pm, dinner 6-9 pm), not the whole session
  const ware = (items, cust, dow) => compute(WARE, items.map(x => x.pk ? { ...x, n: [x.pk[0], x.pk[1], x.pk[0] + x.pk[1]] } : x), cust, dow).map(x => { if (x.unit !== "pc" || !/^w/.test(x.id)) return x; const q = x.q.map(v => v >= 25 ? 5 * Math.round(v / 5) : Math.ceil(v - 1e-9)); return { ...x, q, t: q.map(v => show(v, x.unit)) }; });
  // ---------- 3 printed pages (A4): Noodle, kitchen + pantry, bowls + cutlery. m = {outlet, day, year, target, cust, chk: {l, d}}
  const IC = { Noodle: "🍜", Wok: "🔥", Side: "🥟", Pantry: "🧋", Kitchen: "🍳", Floor: "🙋" }, esc = v => String(v).replace(/[&<>"]/g, x => "&#" + x.charCodeAt(0) + ";");
  const val = (x, i) => x.t[i] + (x.q[i] && !/ /.test(x.t[i]) && x.unit !== "pc" ? `<i> ${x.unit}${x.unit === "set" || x.unit === "egg" || x.unit === "spoon" || x.unit === "pair" ? (x.t[i] === "1" ? "" : "s") : ""}</i>` : "");
  const packTxt = (x, i) => { const p = PACK[x.id], k = p && Math.ceil(x.q[i] / p - 1e-9); return k ? k + (k === 1 ? " pack" : " packs") : ""; };
  const setTxt = (x, i) => x.sets && x.sets[i] ? x.sets[i] + (x.sets[i] === 1 ? " set" : " sets") : "", sets = (x, i) => setTxt(x, i) ? `<em>${setTxt(x, i)}</em>${packTxt(x, i) ? `<em class="pk">${packTxt(x, i)}</em>` : ""}` : "";
  function block(rows, s, m, p, day, gs) {
    const tw = m.two ? (day ? ["Morning", "Evening"] : ["Lunch peak", "Dinner peak"]) : ["Lunch", "Dinner"];             // gs = only these groups
    const r = rows.filter(x => x.s === s && (!gs || gs.includes(x.g))); let g = "", o = "";
    r.forEach(x => { if (x.g !== g) o += `<tr class="gh"><td colspan="${day ? 4 : 3}"><b>${esc(g = x.g)}</b></td></tr>`;
      const bx = i => `<td><s class="${!x.q[i] ? "z" : ((m.chk || {})["ld"[i]] || {})[p + x.id] && m.chk["ld"[i]][p + x.id][0] ? "ok" : ""}"></s><b>${val(x, i)}</b>${day ? sets(x, i) : ""}</td>`;
      o += `<tr><td>${esc(x.nm)}${x.note ? `<small>${esc(x.note)}</small>` : ""}</td>${bx(0)}${bx(1)}${day ? `<td><b>${val(x, 2)}</b>${sets(x, 2)}</td>` : ""}</tr>`; });
    return r.length ? `<div class="pl"><div class="ph"><span>${IC[s]} ${s}</span><i>${r.length} items</i></div><table><tr><th></th><th>${tw[0]}</th><th>${tw[1]}</th>${day ? "<th>All day</th>" : ""}</tr>${o}</table></div>` : "";
  }
  function pages(items, cust, dow, m) {
    const a = ingredients(items, cust, dow), w = ware(items, cust, dow), rm = Math.round(m.target).toLocaleString("en-US");
    const head = (k, h, s) => `<div class="hd"><div class="k">${esc(m.outlet)} · ${k} · ${esc(m.day.toUpperCase())} ${esc(m.year)}</div><h1>${esc(m.day)}: ${h}</h1><div class="s">${s}</div></div>`;
    const sign = m.two ? '<div class="sg"><span>Morning checked by: ____________ Time: ______</span><span>Evening checked by: ____________ Time: ______</span></div>' : '<div class="sg"><span>Lunch checked by: ______________ Time: ________</span><span>Dinner checked by: ______________ Time: ________</span></div>';
    const seats = w.find(x => x.id === "fp"), bowls = w.find(x => x.id === "w6"), one = (b, t) => `<div><b>${b}</b><span>${t}</span></div>`;
    const G1 = ["Signature bowls", "Toppings"], G2 = [...new Set(a.filter(x => x.s === "Noodle").map(x => x.g))].filter(g => !G1.includes(g));
    const am = m.two ? "morning prep" : "lunch", tot = id => { const u = WARE.find(x => x[0] === id)[5]; return items.reduce((s, x) => s + (u[x.id] ? x.n[0] : 0), 0); };
    const rb = m.rb ? m.rb[0] + m.rb[1] : bowls ? bowls.q[0] : 0, r1 = m.rb ? m.rb[0] : 5 * Math.round(rb * .6 / 5), by = m.two ? "<b>Morning prep: ready by 11:45 am</b>, for opening until 6 pm. <b>Evening prep: ready by 5:45 pm</b>, for 6 pm until closing." : `Enough to reach RM ${rm}. Tick ☐ when ready. Dinner: ready by 5:45 pm.`;
    const foot = `<div class="kn"><b>Set</b> = 1 serving. <b>Pack</b> = packs to open. <b>All day</b> = morning + evening. <b>–</b> = use what is left. <b>Max 4 h outside:</b> keep the rest in the chiller and take it out bit by bit. <b>Ready bowl</b> = bean sprouts + garlic oil. Add noodles at order.</div>${sign}
<div class="ft">Ingredient = portions on the prep list × amount for 1 serving in the SOP quick guide.</div></div>`;
    return `<div class="pg plan prep parts">${head("🍜 NOODLE INGREDIENTS", m.two ? "Noodle ingredients, morning and evening prep" : "Noodle ingredients, ready by 11:45 am", by)}
<div class="sec"><div class="k3">${one("RM " + rm, "sales target")}${one(r1, "ready bowls by 11:45 am")}${one(rb - r1, "more ready bowls at 12:45 pm")}</div></div>
<div class="cols"><div>${block(a, "Noodle", m, "i_", 1, G1)}</div><div>${block(a, "Noodle", m, "i_", 1, G2)}</div></div>${foot}`
      + `<div class="pg plan prep parts">${head("🔥 KITCHEN AND 🧋 PANTRY INGREDIENTS", m.two ? "Kitchen and Pantry, morning and evening prep" : "Kitchen and Pantry, ready by 11:45 am", by)}
<div class="sec"><div class="k3">${one("RM " + rm, "sales target")}${one(tot("wk"), "Krapow sets, " + am)}${one(tot("wt"), "Thai drink sets, " + am)}</div></div>
<div class="cols"><div>${block(a, "Wok", m, "i_", 1)}${block(a, "Side", m, "i_", 1)}</div><div>${block(a, "Pantry", m, "i_", 1)}</div></div>${foot}`
      + `<div class="pg plan prep parts ware">${head("BOWLS, PLATES, CUTLERY", "clean and ready by 11:45 am", `Enough to reach RM ${rm}. Kitchen and floor team. Tick ☐ when ready. Dinner: ready by 5:45 pm.`)}
<div class="sec"><div class="k3">${one(bowls ? bowls.t[0] : "–", "6-inch noodle bowls for lunch")}${one(seats ? seats.t[0] : "–", "pairs of chopsticks for lunch")}${one(seats ? seats.t[1] : "–", "pairs of chopsticks for dinner")}</div></div>
<div class="cols"><div>${block(w, "Noodle", m, "w_")}${block(w, "Pantry", m, "w_")}</div><div>${block(w, "Kitchen", m, "w_")}${block(w, "Floor", m, "w_")}</div></div>
<div class="kn"><b>Not enough bowls?</b> Wash and bring back used bowls during the peak. Check: clean, dry, no cracks.</div>${sign}
<div class="ft">Bowls and plates = portions on the prep list. Cutlery = customers for the day (${esc(cust)}) × share that eat in at 12–2 pm and 6–9 pm (POS, 17 Nov–16 Dec).</div></div>`;
  }
  window.BN_PARTS = { ingredients, ware, pages, setTxt, packTxt };
})();
